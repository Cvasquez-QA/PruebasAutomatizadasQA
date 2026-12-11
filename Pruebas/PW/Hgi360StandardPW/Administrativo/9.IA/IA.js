import { test, expect } from '@playwright/test';
import {
    cerrarSesion360,
    ingresarAplicacion,
    cerrarPestana360,
    escribir,
    abrirEnlace360
} from '../../../../../Funciones/HelpersHgi360PW.js';
import { testAdmin8901Config } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

const CONSULTA_IA = 'hola';

async function ejecutarPrueba(page, config) {
    await ingresarAplicacion(page, config);
    await abrirEnlace360(page, 'IA', 'INTELIGENCIA ARTIFICIAL');
    const frame = page.frameLocator('iframe[id^="iframe_tab_"]').first();
    await page.waitForTimeout(1500);
    await escribir(frame.locator('#ConsultaIA .dx-texteditor-input'), CONSULTA_IA, { reemplazar: false });
    await frame.locator('#IAConsultar .dx-icon.dx-icon-arrowup').first().click();
    await page.waitForTimeout(5000);
    await expect(frame.locator('#RespuestaIA .text').nth(1)).toBeAttached();
    await cerrarPestana360(page);
    await cerrarSesion360(page);
}

test.describe('Prueba IA - Test Hgi360 Standard', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdmin8901Config.pagina);
    });

    test('Prueba Respuesta IA - Test Hgi360 Standard', async ({ page }) => {
        await ejecutarPrueba(page, testAdmin8901Config);
    });
});

// Producción (hgi360.com) deshabilitada en HGI360 Standard, igual que en la versión TestCafe:
// test.describe('Prueba IA - Hgi360 Admin', () => {
//     test.beforeEach(async ({ page }) => {
//         await page.goto(hgiAdminConfig.pagina);
//     });
//
//     test('Prueba Respuesta IA - Hgi360 Admin', async ({ page }) => {
//         await ejecutarPrueba(page, hgiAdminConfig);
//     });
// });
