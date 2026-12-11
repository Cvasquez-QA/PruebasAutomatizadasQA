import {
    test,
    expect,
    abrirMaestros,
    cerrarPestana,
    cerrarSesion,
    eliminarRegistroSiExiste,
    ingresarAplicacion,
    eliminarRegistroDesdeGrid,
    ingresarAplicacionMiHappgi,
    escribir
} from '../../../../../../Funciones/HelpersHappgiPW.js';
import { testHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
const CODIGO = '101010';

async function ejecutarPruebaDenominacionesTesthappgi(page, config, ingresar) {
    await ingresar(page, config);
    await abrirMaestros(page, 'DENOMINACIONES');
    await eliminarRegistroSiExiste(page, '#gridDenominaciones', CODIGO);
    await page.locator('#gridDenominaciones .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#txtDenominaciones_StrIdDenominacion .dx-texteditor-input'), CODIGO, {
        reemplazar: false
    });

    await escribir(page.locator('#txtDenominaciones_StrDescripcion .dx-texteditor-input'), 'pruebadescdenominacion', {
        reemplazar: false
    });

    await escribir(page.locator('#txtDenominaciones_IntValor .dx-texteditor-input'), '100000', {
        reemplazar: false
    });

    await page
        .locator('#BtnGuardarDenominaciones span')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(4000);

    await expect(
        page
            .locator('#gridDenominaciones td')
            .filter({
                hasText: CODIGO
            })
            .first()
    ).toBeAttached();

    await page
        .locator('#gridDenominaciones [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]')
        .nth(1)
        .click();

    await page.locator('#txtDenominaciones_StrDescripcion .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtDenominaciones_StrDescripcion .dx-texteditor-input'), 'nuevapruebadesc', {
        reemplazar: false
    });

    await page
        .locator('#BtnGuardarDenominaciones span')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);

    await expect(
        page
            .locator('#gridDenominaciones td')
            .filter({
                hasText: 'nuevapruebadesc'
            })
            .first()
    ).toBeAttached();

    await eliminarRegistroDesdeGrid(page, '#gridDenominaciones');
    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba - Test Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiPosConfig.pagina);
    });

    test('Prueba Denominaciones testhappgi - Test Happgi', async ({ page }) => {
        await ejecutarPruebaDenominacionesTesthappgi(page, testHappgiPosConfig, ingresarAplicacion);
    });
});

test.describe('Prueba - MiHappgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiPosConfig.pagina);
    });

    test('Prueba Denominaciones testhappgi - MiHappgi', async ({ page }) => {
        await ejecutarPruebaDenominacionesTesthappgi(page, miHappgiPosConfig, ingresarAplicacionMiHappgi);
    });
});
