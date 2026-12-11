import { test, expect } from '@playwright/test';
import { abrirMovimientos360, cerrarSesion360, escribir, ingresarAplicacion } from '../../Funciones/HelpersHgi360PW.js';
import { testAdminConfig, testHappgiAdminConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';

/** Hgi360 (ERP web): la consulta de Documentos con fechas de 2014 debe traer documentos. */
async function ejecutarPrueba360(page, config) {
    const lista = page.locator('[data-testid="ListagridDocumentos"], #ListagridDocumentos').filter({ visible: true });
    await ingresarAplicacion(page, config);
    await abrirMovimientos360(page, 'Documentos');
    const fechaInicial = page.locator('#Documento_Consulta_FechaInicial .dx-texteditor-input');
    await expect(fechaInicial, 'No está el filtro de fecha inicial de Documentos').toBeAttached({ timeout: 20000 });
    await escribir(fechaInicial, '2014-01-01');
    await page.keyboard.press('Enter');
    await escribir(page.locator('#Documento_Consulta_FechaFinal .dx-texteditor-input'), '2014-01-30');
    await page.keyboard.press('Enter');
    await page.locator('#ButtonConsultar_btn, #ButtonConsultar').filter({ visible: true }).nth(0).click();
    await page.waitForTimeout(2000);
    const skeleton = page.locator('.erp-grid-skeleton, [class*="skeleton"]').filter({ visible: true });
    await expect(skeleton, 'La consulta de documentos de enero de 2014 no terminó en 3 minutos').toHaveCount(0, { timeout: 180000 });
    const filas = lista.locator('tr.dx-data-row, .dx-datagrid-nodata').filter({ visible: true });
    await expect(filas.first(), 'La consulta de documentos no terminó').toBeAttached({ timeout: 30000 });
    await expect(lista.locator('tr.dx-data-row').filter({ visible: true }).filter({ hasText: /2014/ }).first(),
        'No se encontraron documentos de enero de 2014').toBeAttached();
    await cerrarSesion360(page);
}

test.describe('Prueba consulta documentos Admin - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('Prueba consulta documentos fechas pasadas Admin - Test Hgi360', async ({ page }) => {
        await ejecutarPrueba360(page, testAdminConfig);
    });
});

// [02-nov-2026] Comentado: solo se corren las pruebas en ambientes de test (test.hgi360.com / test.happgi.com).
// test.describe('Prueba consulta documentos Hgi360 Admin', () => {
//     test.beforeEach(async ({ page }) => {
//         await page.goto(hgiAdminConfig.pagina);
//     });
//     test('Prueba consulta documentos fechas pasadas Hgi360 Admin', async ({ page }) => {
//         await ejecutarPrueba360(page, hgiAdminConfig);
//     });
// });

test.describe.skip('Prueba consulta documentos Admin testhappgi', () => {
    test('Prueba consulta documentos fechas pasadas testhappgi Admin', async ({ page }) => {
        await page.goto(testHappgiAdminConfig.pagina);
        // Pendiente: migrar ejecutarPrueba Happgi con HelpersHappgiPW cuando exista.
    });
});