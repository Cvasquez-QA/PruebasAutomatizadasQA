import {
    test,
    expect,
    cerrarSesion,
    ingresarAplicacion,
    cerrarPestana,
    entrarIframe,
    iframeTab,
    escribir
} from '../../../../../Funciones/HelpersHappgiPW.js';
import { testHappgiLiteAdminConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

const CONSULTA_IA = 'hola';

test.describe('Prueba IA testhappgilite Admin', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteAdminConfig.pagina);
    });

    test('Prueba Respuesta IA testhappgilite', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiLiteAdminConfig);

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

        await escribir(page.locator('#ConsultaIA .dx-texteditor-input'), CONSULTA_IA, {
            reemplazar: false
        });

        await page.locator('#IAConsultar .dx-icon.dx-icon-arrowup').first().click();
        await page.waitForTimeout(5000);
        await expect(page.locator('#RespuestaIA .text').nth(1)).toBeAttached();
        await cerrarPestana(page);
        await cerrarSesion(page);
    });
});
