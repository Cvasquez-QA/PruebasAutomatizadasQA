import { test, expect } from '@playwright/test';
import {
    cerrarPestana360,
    cerrarSesion360,
    desmarcarCheckboxSiEsta,
    editarTransaccion360,
    elegirEnLookup360,
    guardarMaestro360,
    ingresarAplicacion,
    marcarCheckboxSiNoEsta,
    existe
} from '../../Funciones/HelpersHgi360PW.js';
import { nuevoDocumento360 } from '../../Funciones/HelpersDocumentos360PW.js';
import { testAdminConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * INC107 - Con moneda por defecto DOLAR en la TX 01FE (pestaña Pedidos) y "Maneja moneda" marcado, un documento nuevo
 * trae DOLAR en Ubicación. Al final se restauran la moneda y el check originales de la TX. No se guarda ningún documento.
 */

const TX = ['01FE', /^\s*01FE -/i];
const MONEDA = 'DOLAR';
const LOOKUP_MONEDA = '#TxtTransaccion_StrMonedaDocAux';
const CHECK_MONEDA = '#TxtTransaccion_Doc_ManejaMoneda';

async function configurarTransaccion(page, moneda, manejaMoneda) {
    await editarTransaccion360(page, TX[0], 'Pedidos');
    const anterior = (await page.locator(`${LOOKUP_MONEDA} .dx-lookup-field`).innerText()).replace(/\s+/g, ' ').trim();
    if (moneda) {
        await elegirEnLookup360(page, LOOKUP_MONEDA, moneda);
    } else {
        const limpiar = page.locator(`${LOOKUP_MONEDA} .dx-clear-button-area`);
        if (await existe(limpiar)) {
            await limpiar.click();
        }
    }
    await page.locator('#tabs_documento_Documentos').click();
    await page.waitForTimeout(1000);
    const manejabaMoneda = (await page.locator(CHECK_MONEDA).getAttribute('aria-checked')) === 'true';
    if (manejaMoneda) {
        await marcarCheckboxSiNoEsta(page, CHECK_MONEDA);
    } else {
        await desmarcarCheckboxSiEsta(page, CHECK_MONEDA);
    }
    await guardarMaestro360(page, 'Transaccion');
    await cerrarPestana360(page);
    return { moneda: /^(Seleccione|Select)/i.test(anterior) ? '' : anterior, manejaMoneda: manejabaMoneda };
}

async function ejecutarPrueba(page, config) {
    const confirmar = page.locator('button.swal2-confirm').filter({ visible: true });

    await ingresarAplicacion(page, config);
    const original = await configurarTransaccion(page, MONEDA, true);
    let monedaDocumento = '';
    try {
        await nuevoDocumento360(page, TX[0], TX[1]);
        await page.locator('#tabs_documento_Ubicacion').click();
        await page.waitForTimeout(1500);
        monedaDocumento = (await page.locator('#Documento_Moneda').innerText()).replace(/\s+/g, ' ').trim();
        await cerrarPestana360(page);
        if (await existe(confirmar.first(), 2000)) {
            await confirmar.first().click();
        }
    } finally {
        await configurarTransaccion(page, original.moneda, original.manejaMoneda);
    }
    expect(monedaDocumento, `La moneda del documento ("${monedaDocumento}") no coincide con la moneda por defecto de la transacción (${MONEDA})`)
        .toContain(MONEDA);
    await cerrarSesion360(page);
}

test.describe('INC107 Moneda defecto en documento - Test Hgi360 Admin', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('INC107 Moneda defecto en documento - Test Hgi360 Admin', async ({ page }) => {
        await ejecutarPrueba(page, testAdminConfig);
    });
});

// [02-nov-2026] Comentado: solo se corren las pruebas en ambientes de test (test.hgi360.com / test.happgi.com).
// fixture `INC107 Moneda defecto en documento - Hgi360 Admin`
//     .page(hgiAdminConfig.pagina)
//     .afterEach(async t => {
//         await limpiarCacheChromeTestCafe(t);
//     });

// test('INC107 Moneda defecto en documento - Hgi360 Admin', async t => {
//     await ejecutarPrueba(t, hgiAdminConfig);
// });