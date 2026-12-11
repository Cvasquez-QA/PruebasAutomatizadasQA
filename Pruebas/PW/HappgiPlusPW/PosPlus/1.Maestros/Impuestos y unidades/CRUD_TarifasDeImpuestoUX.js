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
const CODIGO = 'micodigo123';

async function ejecutarPruebaTarifaDeImpuestoTesthappgi(page, config, ingresar) {
    await ingresar(page, config);
    await abrirMaestros(page, 'TARIFAS IMPUESTO');
    await eliminarRegistroSiExiste(page, '#gridTarifasImpto1', CODIGO);
    await page.locator('#gridTarifasImpto1 .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#txtIntIdCodigo'), CODIGO, {
        reemplazar: false
    });

    await escribir(page.locator('#txtTarifaImpto1_Descripcion .dx-texteditor-input'), 'midectaridaimpuyesto', {
        reemplazar: false
    });

    await escribir(page.locator('#txtTarifaImpto1_Porcentaje .dx-texteditor-input'), '333', {
        reemplazar: false
    });

    await page
        .locator('#BtnGuardarTarifaImpto1 span')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(4000);

    await expect(
        page
            .locator('#gridTarifasImpto1 td')
            .filter({
                hasText: CODIGO
            })
            .first()
    ).toBeAttached();

    await page
        .locator('#gridTarifasImpto1 [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]')
        .nth(1)
        .click();

    await page.locator('#txtTarifaImpto1_Descripcion .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtTarifaImpto1_Descripcion .dx-texteditor-input'), 'minuevadesc', {
        reemplazar: false
    });

    await page.locator('#txtTarifaImpto1_Porcentaje .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtTarifaImpto1_Porcentaje .dx-texteditor-input'), '12,2', {
        reemplazar: false
    });

    await page
        .locator('#BtnGuardarTarifaImpto1 span')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(4000);
    await eliminarRegistroDesdeGrid(page, '#gridTarifasImpto1');
    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba - Test Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiPosConfig.pagina);
    });

    test('Prueba Tarifa de Impuesto testhappgi - Test Happgi', async ({ page }) => {
        await ejecutarPruebaTarifaDeImpuestoTesthappgi(page, testHappgiPosConfig, ingresarAplicacion);
    });
});

test.describe('Prueba - MiHappgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiPosConfig.pagina);
    });

    test('Prueba Tarifa de Impuesto testhappgi - MiHappgi', async ({ page }) => {
        await ejecutarPruebaTarifaDeImpuestoTesthappgi(page, miHappgiPosConfig, ingresarAplicacionMiHappgi);
    });
});
