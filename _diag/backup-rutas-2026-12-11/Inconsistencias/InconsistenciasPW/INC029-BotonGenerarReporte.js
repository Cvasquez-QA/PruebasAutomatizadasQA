import { test, expect } from '@playwright/test';
import { abrirReportes360, cerrarSesion360, ingresarAplicacion } from '../../Funciones/HelpersHgi360PW.js';
import { hgiAdminConfig, testAdminConfig, testHappgiAdminConfig, miHappgiAdminConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';

const listaPlantillas360 = page => page.locator('[id$="_SlbListaPlantillas"]');
const btnGenerar360 = page => page.locator('[id$="_BtnGenerar"]').filter({ visible: true });
const filasReporte360 = page => page.locator('[id$="_GridReportes"] tr.dx-data-row').filter({ visible: true });

const generarReporte360 = async (page, plantilla) => {
    await expect(listaPlantillas360(page), 'No cargó la lista de plantillas del reporte').toBeAttached({ timeout: 20000 });
    await listaPlantillas360(page).click();
    await page.locator('.dx-overlay-content').filter({ visible: true }).locator('.dx-list-item').filter({ hasText: plantilla }).click();
    await page.waitForTimeout(1500);
    await btnGenerar360(page).click();
    await expect(filasReporte360(page), `El botón Generar no trajo datos para ${plantilla}`).not.toHaveCount(0, { timeout: 30000 });
};

async function ejecutarPrueba360(page, config) {
    await ingresarAplicacion(page, config);
    await abrirReportes360(page, 'Maestros');
    await generarReporte360(page, 'Terceros');
    await generarReporte360(page, 'Productos');
    await cerrarSesion360(page);
}

test.describe('Prueba boton generar reportes Admin - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('Prueba boton generar reportes Admin - Test Hgi360', async ({ page }) => {
        await ejecutarPrueba360(page, testAdminConfig);
    });
});

// [02-nov-2026] Comentado: solo se corren las pruebas en ambientes de test (test.hgi360.com / test.happgi.com).
// test.describe('Prueba boton generar reportes Admin Hgi360', () => {
//     test.beforeEach(async ({ page }) => {
//         await page.goto(hgiAdminConfig.pagina);
//     });
//     test('Prueba boton generar reportes Admin Hgi360', async ({ page }) => {
//         await ejecutarPrueba360(page, hgiAdminConfig);
//     });
// });

test.describe.skip('Prueba boton generar reportes Admin testhappgi', () => {
    test('Prueba boton generar reportes Admin testhappgi', async ({ page }) => {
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