import { test, expect } from '@playwright/test';
import { abrirReportes360, cerrarSesion360, ingresarAplicacion, existe } from '../../Funciones/HelpersHgi360PW.js';
import { hgiAdminConfig, testAdminConfig, testHappgiAdminConfig, miHappgiAdminConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';

async function ejecutarPrueba360(page, config) {
    const listaPlantillas = page => page.locator('[id$="_SlbListaPlantillas"]');
    const cargando = page => page.locator('#divImgLoading, .dx-loadpanel-content, .erp-loading, [class*="spinner"]').filter({ visible: true });
    const toastError = page => page.locator('.erp-toast[data-type="error"]').filter({ visible: true });
    const exportar = page => page.locator('[id$="_BtnExportar"], [id$="_BtnExcel"], .dx-button').filter({ visible: true }).filter({ hasText: /^\s*(Exportar|Excel)\s*$/i });

    await ingresarAplicacion(page, config);
    await abrirReportes360(page, 'Cartera');
    await expect(listaPlantillas(page), 'No cargó la lista de plantillas del reporte').toBeAttached({ timeout: 20000 });
    await listaPlantillas(page).click();
    await page.locator('.dx-overlay-content').filter({ visible: true }).locator('.dx-list-item').filter({ hasText: 'Cartera X Edades' }).click();
    await page.waitForTimeout(1500);
    await page.locator('[id$="_BtnGenerar"]').filter({ visible: true }).click();
    await page.waitForTimeout(5000);

    await expect(exportar(page), 'No apareció el botón de exportar a Excel').toBeAttached({ timeout: 15000 });
    await exportar(page).nth(0).click();
    const mostroCarga = await existe(cargando(page), 3000);
    await page.waitForTimeout(5000);
    await expect(toastError(page), `La exportación terminó con error${mostroCarga ? '' : ' (no se vio indicador de carga)'}`).toHaveCount(0);
    await cerrarSesion360(page);
}

test.describe('Prueba boton exportar reportes Admin - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('Prueba boton exportar reportes Admin - Test Hgi360', async ({ page }) => {
        await ejecutarPrueba360(page, testAdminConfig);
    });
});

// [02-nov-2026] Comentado: solo se corren las pruebas en ambientes de test (test.hgi360.com / test.happgi.com).
// test.describe('Prueba boton exportar reportes Admin Hgi360', () => {
//     test.beforeEach(async ({ page }) => {
//         await page.goto(hgiAdminConfig.pagina);
//     });
//     test('Prueba boton exportar reportes Admin Hgi360', async ({ page }) => {
//         await ejecutarPrueba360(page, hgiAdminConfig);
//     });
// });

test.describe.skip('Prueba boton generar reportes Admin testhappgi', () => {
    test('Prueba boton exportar reportes Admin testhappgi', async ({ page }) => {
        await page.goto(testHappgiAdminConfig.pagina);
        // Pendiente: migrar con HelpersHappgiPW cuando exista.
    });
});

// [02-nov-2026] Comentado: solo se corren las pruebas en ambientes de test (test.hgi360.com / test.happgi.com).
// test.describe.skip('Prueba boton generar reportes Admin mihappgi', () => {
//     test('Prueba boton exportar reportes Admin mihappgi', async ({ page }) => {
//         await page.goto(miHappgiAdminConfig.pagina);
//     });
// });