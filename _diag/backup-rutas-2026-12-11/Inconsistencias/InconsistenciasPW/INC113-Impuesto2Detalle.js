import { test, expect } from '@playwright/test';
import {
    cerrarPestana360,
    cerrarSesion360,
    desmarcarCheckboxSiEsta,
    editarTransaccion360,
    guardarMaestro360,
    ingresarAplicacion,
    marcarCheckboxSiNoEsta,
    escribir,
    existe
} from '../../Funciones/HelpersHgi360PW.js';
import {
    eliminarDocumentoActual360,
    esperarLineasDocumento,
    escribirProductoDocumento,
    guardarDocumento360,
    nuevoDocumento360,
    numeroDesdeTexto,
    subirLineaDocumento
} from '../../Funciones/HelpersDocumentos360PW.js';
import { testAdminConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * INC113 - TX 01QA: el Impuesto 2 digitado en la línea solo se conserva cuando la TX es cuenta por pagar.
 * Se restaura el check de cuenta por pagar original. Los documentos se eliminan.
 */

const TX = ['01QA', /^\s*01QA -/i];
const IMPUESTO2 = 5000;
const CHECK_CXP = '#TxtTransaccion_Cartera_CuentaPagar';

async function configurarCuentaPagar(page, activar) {
    await editarTransaccion360(page, TX[0], 'Cartera');
    const anterior = (await page.locator(CHECK_CXP).getAttribute('aria-checked')) === 'true';
    if (activar) {
        await marcarCheckboxSiNoEsta(page, CHECK_CXP);
    } else {
        await desmarcarCheckboxSiEsta(page, CHECK_CXP);
    }
    await guardarMaestro360(page, 'Transaccion');
    await cerrarPestana360(page);
    return anterior;
}

async function impuesto2Grabado(page, exigirCampo) {
    const inputImpuesto2 = page.locator('#txtDocumento_Detalle_VrImpuesto2_cursor_1');
    const inputCantidad = page.locator('#txtDocumento_Detalle_Cantidad_cursor_1');

    await nuevoDocumento360(page, TX[0], TX[1]);
    await guardarDocumento360(page);
    try {
        await escribirProductoDocumento(page, '01');
        await escribir(inputCantidad, '1');
        if (!exigirCampo && !await existe(inputImpuesto2.first(), 5000)) {
            return null;
        }
        await expect(inputImpuesto2, 'La línea no muestra el campo Impuesto 2').toBeAttached({ timeout: 5000 });
        await escribir(inputImpuesto2, String(IMPUESTO2));
        await page.locator('#txtDocumento_Detalle_Boton_1 .dx-icon-save').click();
        await page.waitForTimeout(1500);
        await esperarLineasDocumento(page, 1, 'No se grabó la línea del producto 01');
        await subirLineaDocumento(page, 0);
        return numeroDesdeTexto(await inputImpuesto2.inputValue());
    } finally {
        await eliminarDocumentoActual360(page);
        await cerrarPestana360(page);
    }
}

async function ejecutarPrueba(page, config) {
    await ingresarAplicacion(page, config);
    const original = await configurarCuentaPagar(page, false);
    let sinCxP;
    let conCxP;
    try {
        sinCxP = await impuesto2Grabado(page, false);
        await configurarCuentaPagar(page, true);
        conCxP = await impuesto2Grabado(page, true);
    } finally {
        await configurarCuentaPagar(page, original);
    }
    expect(sinCxP, `Sin cuenta por pagar el Impuesto 2 no debería conservarse en ${IMPUESTO2}`).not.toBe(IMPUESTO2);
    expect(conCxP, `Con cuenta por pagar se esperaba conservar el Impuesto 2 = ${IMPUESTO2}, quedó ${conCxP}`).toBe(IMPUESTO2);
    await cerrarSesion360(page);
}

test.describe('INC113 Impuesto 2 detalle - Test Hgi360 Admin', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('INC113 Impuesto 2 detalle - Test Hgi360 Admin', async ({ page }) => {
        await ejecutarPrueba(page, testAdminConfig);
    });
});

// [02-nov-2026] Comentado: solo se corren las pruebas en ambientes de test (test.hgi360.com / test.happgi.com).
// fixture `INC113 Impuesto 2 detalle - Hgi360 Admin`
//     .page(hgiAdminConfig.pagina)
//     .afterEach(async t => {
//         await limpiarCacheChromeTestCafe(t);
//     });

// test('INC113 Impuesto 2 detalle - Hgi360 Admin', async t => {
//     await ejecutarPrueba(t, hgiAdminConfig);
// });