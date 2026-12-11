import { test, expect } from '@playwright/test';
import {
    abrirMovimientos360,
    cerrarPestana360,
    cerrarSesion360,
    filtrarPor,
    ingresarAplicacion,
    TERCERO,
    existe
} from '../../Funciones/HelpersHgi360PW.js';
import { testAdminConfig, testPosWebConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * INC109 - Consulta de Documentos: con el filtro de tercero aplicado, al pulsar Nuevo y volver con Atrás
 * el filtro de tercero se conserva. No se guarda nada.
 */

async function ejecutarPrueba(page, config) {
    const filtroTercero = page.locator('#Documento_Consulta_Tercero, #Filtro_Documento_Tercero').filter({ visible: true });

    await ingresarAplicacion(page, config);
    await abrirMovimientos360(page, 'Documentos');
    await expect(page.locator('.erp-page-skeleton-toolbar').filter({ visible: true })).toHaveCount(0, { timeout: 20000 });
    await expect(filtroTercero.first(), 'La consulta de Documentos no tiene filtro de tercero').toBeAttached({ timeout: 20000 });
    await filtroTercero.locator('.dx-lookup-field, .dx-dropdowneditor-input-wrapper').first().click();
    await filtrarPor(page, TERCERO);
    await page.locator('.dx-overlay-content').filter({ visible: true }).locator('.dx-list-item')
        .filter({ hasText: new RegExp(`^\\s*${TERCERO} -`) }).first().click({ timeout: 10000 });
    await page.locator('#ButtonConsultar_btn, #ButtonConsultar').filter({ visible: true }).first().click();
    await page.waitForTimeout(3000);
    await page.locator('#BtnNuevoDocumento_btn, #BtnNuevoDocumento').filter({ visible: true }).first().click();
    await expect(page.locator('#Documento_Transaccion'), 'No abrió el documento nuevo').toBeVisible({ timeout: 15000 });
    await page.locator('#BtnAtrasDocumento_btn, #BtnAtrasDocumento').filter({ visible: true }).first().click();
    await page.waitForTimeout(2000);
    const confirmar = page.locator('button.swal2-confirm').filter({ visible: true });
    if (await existe(confirmar.first(), 2000)) {
        await confirmar.first().click();
    }
    await expect(filtroTercero.filter({ hasText: TERCERO }).first(),
        `El filtro de tercero no conservó "${TERCERO}" al volver atrás`).toBeAttached({ timeout: 10000 });
    await cerrarPestana360(page);
    await cerrarSesion360(page);
}

test.describe('INC109 Filtro consulta documentos - Test Hgi360 Pos', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPosWebConfig.pagina);
    });

    test('INC109 Filtro consulta documentos - Test Hgi360 Pos', async ({ page }) => {
        await ejecutarPrueba(page, testPosWebConfig);
    });
});

// [02-nov-2026] Comentado: solo se corren las pruebas en ambientes de test (test.hgi360.com / test.happgi.com).
// fixture `INC109 Filtro consulta documentos - Hgi360 Pos`
//     .page(hgiPosConfig.pagina)
//     .afterEach(async t => {
//         await limpiarCacheChromeTestCafe(t);
//     });

// test('INC109 Filtro consulta documentos - Hgi360 Pos', async t => {
//     await ejecutarPrueba(t, hgiPosConfig);
// });

test.describe('INC109 Filtro consulta documentos - Test Hgi360 Admin', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('INC109 Filtro consulta documentos - Test Hgi360 Admin', async ({ page }) => {
        await ejecutarPrueba(page, testAdminConfig);
    });
});

// [02-nov-2026] Comentado: solo se corren las pruebas en ambientes de test (test.hgi360.com / test.happgi.com).
// fixture `INC109 Filtro consulta documentos - Hgi360 Admin`
//     .page(hgiAdminConfig.pagina)
//     .afterEach(async t => {
//         await limpiarCacheChromeTestCafe(t);
//     });

// test('INC109 Filtro consulta documentos - Hgi360 Admin', async t => {
//     await ejecutarPrueba(t, hgiAdminConfig);
// });