import {
    test,
    expect,
    eliminarRegistroSiExiste,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    abrirMaestros,
    cerrarSesion,
    cerrarPestana,
    escribir
} from '../../../../../../Funciones/HelpersHappgiPW.js';
import { miHappgiContableConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiLiteContableConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

const CODIGO = '81';
const FESTIVOS = '4';

async function ejecutarPrueba(page, config, ingresar) {
    await ingresar(page, config);
    await abrirMaestros(page, 'CALENDARIO');
    await eliminarRegistroSiExiste(page, '#gridCalendario', CODIGO, 1);
    await page.locator('#gridCalendario .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#txtIdCalendario'), CODIGO, {
        reemplazar: false
    });

    await page.waitForTimeout(2000);
    await page.locator('#txtCalendario_FechaInicial .dx-texteditor-input').first().click();
    await page.keyboard.press('2');
    await page.keyboard.press('0');
    await page.keyboard.press('2');
    await page.keyboard.press('6');
    await page.keyboard.press('0');
    await page.keyboard.press('2');
    await page.keyboard.press('0');
    await page.keyboard.press('3');
    await page.locator('#txtCalendario_FechaFinal .dx-texteditor-input').first().dblclick();
    await page.keyboard.press('2');
    await page.keyboard.press('0');
    await page.keyboard.press('2');
    await page.keyboard.press('6');
    await page.keyboard.press('0');
    await page.keyboard.press('2');
    await page.keyboard.press('0');
    await page.keyboard.press('3');

    await page
        .locator('#BtnGuardarCalendario div')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);

    await page
        .locator('#BtnGuardarCalendario div')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(4000);

    await expect(
        page
            .locator('#gridCalendario td')
            .filter({
                hasText: CODIGO
            })
            .first()
    ).toBeVisible();

    await page.locator('#gridCalendario [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1).click();

    await escribir(page.locator('#txtCalendario_Festivos .dx-texteditor-input'), FESTIVOS, {
        reemplazar: false
    });

    await page
        .locator('#BtnGuardarCalendario div')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(4000);
    await eliminarRegistroSiExiste(page, '#gridCalendario', CODIGO, 1);
    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba Calendario - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteContableConfig.pagina);
    });

    test('Prueba Calendario Happgi CRUD - Test HappgiLite', async ({ page }) => {
        await ejecutarPrueba(page, testHappgiLiteContableConfig, ingresarAplicacion);
    });

    // fixture `Prueba Calendario - MiHappgi`
    //     .page(miHappgiContableConfig.pagina);

    // test('Prueba Calendario Happgi CRUD - MiHappgi', async t => {
    //     await ejecutarPrueba(t, miHappgiContableConfig, ingresarAplicacionMiHappgi);
    // });
});
