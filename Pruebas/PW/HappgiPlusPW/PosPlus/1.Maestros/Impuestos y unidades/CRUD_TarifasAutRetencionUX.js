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
const CODIGO = '1234567';

async function ejecutarPruebaTarifaAutRetenciN(page, config, ingresar) {
    await ingresar(page, config);
    await abrirMaestros(page, 'TARIFAS AUT. RETENCIÓN');
    await eliminarRegistroSiExiste(page, '#gridTarifasCree', CODIGO);
    await page.locator('#gridTarifasCree .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#txtTarifaCree_Idfoco'), CODIGO, {
        reemplazar: false
    });

    await escribir(page.locator('#txtTarifaCree_Descripcion .dx-texteditor-input'), 'MIDESC123', {
        reemplazar: false
    });

    await escribir(page.locator('#txtTarifaCree_PorTar .dx-texteditor-input'), '87500', {
        reemplazar: false
    });

    await page
        .locator('#BtnGuardarTarifaCree span')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(4000);

    await expect(
        page
            .locator('#gridTarifasCree td')
            .filter({
                hasText: CODIGO
            })
            .first()
    ).toBeAttached();

    await page.locator('#gridTarifasCree [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1).click();

    await page.locator('#txtTarifaCree_Descripcion .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtTarifaCree_Descripcion .dx-texteditor-input'), 'MINUEVADESC', {
        reemplazar: false
    });

    await page.locator('#txtTarifaCree_PorTar .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtTarifaCree_PorTar .dx-texteditor-input'), '10278', {
        reemplazar: false
    });

    await page
        .locator('#BtnGuardarTarifaCree span')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);
    await eliminarRegistroDesdeGrid(page, '#gridTarifasCree');
    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba - Test Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiPosConfig.pagina);
    });

    test('Prueba Tarifa AUT. RETENCIÓN testhappgi - Test Happgi', async ({ page }) => {
        await ejecutarPruebaTarifaAutRetenciN(page, testHappgiPosConfig, ingresarAplicacion);
    });
});

test.describe('Prueba - MiHappgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiPosConfig.pagina);
    });

    test('Prueba Tarifa AUT. RETENCIÓN testhappgi - MiHappgi', async ({ page }) => {
        await ejecutarPruebaTarifaAutRetenciN(page, miHappgiPosConfig, ingresarAplicacionMiHappgi);
    });
});
