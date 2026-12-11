import { test, expect } from '@playwright/test';
import { cerrarPestana360, cerrarSesion360, ingresarAplicacion, escribir, existe } from '../../Funciones/HelpersHgi360PW.js';
import {
    elegirTerceroDocumento,
    eliminarDocumentoActual360,
    escribirProductoDocumento,
    guardarDocumento360,
    nuevoDocumento360
} from '../../Funciones/HelpersDocumentos360PW.js';
import { testAdminConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * INC114 - Producto 01 con cantidad 1.000.000.000: la factura 01FE avisa "Cantidad Inexistente" y el pedido 07QA
 * avisa "La cantidad mas los pedidos supera el saldo existente". Los documentos se eliminan.
 */

const CANTIDAD_EXCESIVA = '1000000000';

const aviso = (page, texto) => page.locator('.erp-toast, .swal2-popup, .erp-form-error__text').filter({ visible: true }).filter({ hasText: texto });

async function mensajeConCantidadExcesiva(page, tx, texto) {
    const inputCantidad = page.locator('#txtDocumento_Detalle_Cantidad_cursor_1');

    await nuevoDocumento360(page, tx, new RegExp(`^\\s*${tx} -`, 'i'));
    const dependencia = page.locator('#Documento_Dependencia .dx-texteditor-input');
    if (await existe(dependencia) && !(await dependencia.inputValue())) {
        await elegirTerceroDocumento(page, '811021438');
    }
    await guardarDocumento360(page);
    let avisado;
    try {
        await escribirProductoDocumento(page, '01');
        await escribir(inputCantidad, CANTIDAD_EXCESIVA);
        await page.keyboard.press('Enter');
        avisado = await existe(aviso(page, texto).first(), 10000);
        if (!avisado) {
            await page.locator('#txtDocumento_Detalle_Boton_1 .dx-icon-save').click();
            avisado = await existe(aviso(page, texto).first(), 10000);
        }
        const confirmar = page.locator('button.swal2-confirm').filter({ visible: true });
        if (await existe(confirmar.first())) {
            await confirmar.first().click();
        }
    } finally {
        await eliminarDocumentoActual360(page);
        await cerrarPestana360(page);
    }
    return avisado;
}

async function ejecutarPrueba(page, config) {
    await ingresarAplicacion(page, config);
    const factura = await mensajeConCantidadExcesiva(page, '01FE', /Cantidad Inexistente/i);
    const pedido = await mensajeConCantidadExcesiva(page, '07QA', /La cantidad mas los pedidos supera el saldo/i);
    expect(factura, 'La factura 01FE no mostró "Cantidad Inexistente"').toBeTruthy();
    expect(pedido, 'El pedido 07QA no mostró "La cantidad mas los pedidos supera el saldo existente"').toBeTruthy();
    await cerrarSesion360(page);
}

test.describe('INC114 Mensaje inventario pedidos - Test Hgi360 Admin', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('INC114 Mensaje inventario pedidos - Test Hgi360 Admin', async ({ page }) => {
        await ejecutarPrueba(page, testAdminConfig);
    });
});

// [02-nov-2026] Comentado: solo se corren las pruebas en ambientes de test (test.hgi360.com / test.happgi.com).
// fixture `INC114 Mensaje inventario pedidos - Hgi360 Admin`
//     .page(hgiAdminConfig.pagina)
//     .afterEach(async t => {
//         await limpiarCacheChromeTestCafe(t);
//     });

// test('INC114 Mensaje inventario pedidos - Hgi360 Admin', async t => {
//     await ejecutarPrueba(t, hgiAdminConfig);
// });