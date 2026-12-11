import { test, expect } from '@playwright/test';
import { abrirReportes360, cerrarSesion360, ingresarAplicacion, existe } from '../../Funciones/HelpersHgi360PW.js';
import { hgiAdminConfig, testAdminConfig, testHappgiAdminConfig, miHappgiAdminConfig, offPosConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';

async function ejecutarPrueba360(page, config) {
    const listaPlantillas = page => page.locator('[id$="_SlbListaPlantillas"]');
    const gridReporte = page => page.locator('[id$="_GridReportes"]').filter({ visible: true });

    await ingresarAplicacion(page, config);
    await abrirReportes360(page, 'Cartera');
    await expect(listaPlantillas(page), 'No cargó la lista de plantillas del reporte').toBeAttached({ timeout: 20000 });
    await listaPlantillas(page).click();
    await page.locator('.dx-overlay-content').filter({ visible: true }).locator('.dx-list-item').filter({ hasText: 'Cartera X Edades' }).click();
    await page.waitForTimeout(1500);
    await page.locator('[id$="_BtnGenerar"]').filter({ visible: true }).click();
    await expect(gridReporte(page).locator('tr.dx-data-row, tr.dx-group-row')).not.toHaveCount(0, { timeout: 30000 });
    const pie = gridReporte(page).locator('.dx-pager, .dx-info');
    const textoPie = await existe(pie, 2000) ? (await pie.nth(0).innerText()).replace(/\s+/g, ' ') : 'sin paginador';
    await expect(gridReporte(page).filter({ hasText: /Total registros/i }), `No se totalizaron los registros (pie del reporte: ${textoPie})`).toBeAttached();
    await cerrarSesion360(page);
}

test.describe('Prueba totalizar reportes Admin - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('Prueba totalizar reportes Admin - Test Hgi360', async ({ page }) => {
        await ejecutarPrueba360(page, testAdminConfig);
    });
});

// [02-nov-2026] Comentado: solo se corren las pruebas en ambientes de test (test.hgi360.com / test.happgi.com).
// test.describe('Prueba boton generar reportes Admin Hgi360', () => {
//     test.beforeEach(async ({ page }) => {
//         await page.goto(hgiAdminConfig.pagina);
//     });
//     test('Prueba boton exportar reportes Admin Hgi360', async ({ page }) => {
//         await ejecutarPrueba360(page, hgiAdminConfig);
//     });
// });

// [02-nov-2026] Comentado: solo se corren las pruebas en ambientes de test (test.hgi360.com / test.happgi.com).
// test.describe.skip('Prueba boton generar reportes Admin mihappgi', () => {
//     test('Prueba boton exportar reportes Admin mihappgi', async ({ page }) => {
//         await page.goto(miHappgiAdminConfig.pagina);
//     });
// });

test.describe.skip('Prueba boton generar reportes Admin testhappgi', () => {
    test('Prueba boton exportar reportes Admin testhappgi', async ({ page }) => {
        await page.goto(testHappgiAdminConfig.pagina);
        // Pendiente: migrar con HelpersHappgiPW cuando exista.
    });
});

// [02-nov-2026] Comentado: solo se corren las pruebas en ambientes de test (test.hgi360.com / test.happgi.com).
// test.describe('Prueba boton generar reportes Admin off', () => {
//     test.beforeEach(async ({ page }) => {
//         await page.goto(offPosConfig.pagina);
//     });
//     test('Prueba boton exportar reportes Admin off', async ({ page }) => {
//         // Pendiente: flujo Happgi/off con HelpersHappgiPW.
//     });
// });