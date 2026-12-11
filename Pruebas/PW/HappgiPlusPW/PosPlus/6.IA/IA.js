import {
    test,
    expect,
    cerrarPestana,
    cerrarSesion,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    entrarIframe,
    iframeTab,
    escribir
} from '../../../../../Funciones/HelpersHappgiPW.js';
import { testHappgiPosConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

async function ejecutarPruebaRespuestaIa(page, config, ingresar) {
    await ingresar(page, config);

    await page
        .locator('a')
        .filter({
            hasText: 'IA'
        })
        .first()
        .click();

    await page
        .locator('span')
        .filter({
            hasText: 'INTELIGENCIA ARTIFICIAL'
        })
        .first()
        .click();

    await page.waitForTimeout(1500);
    await entrarIframe(page, iframeTab(page));
    await page.waitForTimeout(1500);

    await escribir(page.locator('#ConsultaIA .dx-texteditor-input'), 'hola', {
        reemplazar: false
    });

    await page.locator('#IAConsultar .dx-icon.dx-icon-arrowup').first().click();
    await page.waitForTimeout(5000);
    await expect(page.locator('#RespuestaIA .text').nth(1)).toBeAttached();
    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba - Test Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiPosConfig.pagina);
    });

    test('Prueba Respuesta IA - Test Happgi', async ({ page }) => {
        await ejecutarPruebaRespuestaIa(page, testHappgiPosConfig, ingresarAplicacion);
    });
});

test.describe('Prueba - MiHappgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiPosConfig.pagina);
    });

    test('Prueba Respuesta IA - MiHappgi', async ({ page }) => {
        await ejecutarPruebaRespuestaIa(page, miHappgiPosConfig, ingresarAplicacionMiHappgi);
    });
});
