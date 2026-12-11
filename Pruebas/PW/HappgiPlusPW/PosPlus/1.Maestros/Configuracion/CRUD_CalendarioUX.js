import {
    test,
    expect,
    abrirMaestros,
    cerrarPestana,
    cerrarSesion,
    eliminarRegistroSiExiste,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    escribir
} from '../../../../../../Funciones/HelpersHappgiPW.js';
import { testHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

const CODIGO = '81';
const FESTIVOS = '4';

async function ejecutarPruebaCalendarioHappgi(page, config, ingresar) {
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
    ).toBeAttached();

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

test.describe('Prueba Calendario - Test Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiPosConfig.pagina);
    });

    test('Prueba Calendario Happgi CRUD - Test Happgi', async ({ page }) => {
        await ejecutarPruebaCalendarioHappgi(page, testHappgiPosConfig, ingresarAplicacion);
    });
});

test.describe('Prueba Calendario - MiHappgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiPosConfig.pagina);
    });

    test('Prueba Calendario Happgi CRUD - MiHappgi', async ({ page }) => {
        await ejecutarPruebaCalendarioHappgi(page, miHappgiPosConfig, ingresarAplicacionMiHappgi);
    });
});
