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

async function ejecutarPruebaBodegasHappgi(page, config, ingresar) {
    await ingresar(page, config);
    await abrirMaestros(page, 'BODEGAS');
    await eliminarRegistroSiExiste(page, '#gridBodegas', CODIGO);
    await page.locator('#gridBodegas .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#txtIdBodegafocus'), CODIGO, {
        reemplazar: false
    });

    await escribir(page.locator('#txtBodega_Descripcion .dx-texteditor-input'), DESCRIPCION, {
        reemplazar: false
    });

    await escribir(page.locator('#txtBodega_Direccion .dx-texteditor-input'), 'direcciónmibidega123', {
        reemplazar: false
    });

    await escribir(page.locator('#txtBodega_Telefono .dx-texteditor-input'), '1623456as', {
        reemplazar: false
    });

    await page.locator('#txtBodega_Responsable .dx-texteditor-input').first().click();

    await escribir(page.locator('#txtBodega_Responsable .dx-texteditor-input'), 'nosé', {
        reemplazar: false
    });

    await page.locator('#txtBodega_ListaPrecios .dx-lookup-field').first().click();
    await page.locator('#txtBodega_Estado .dx-radiobutton-icon').nth(2).click();

    await page
        .locator('#BtnActualizarBodega span')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(4000);

    await expect(
        page
            .locator('#gridBodegas td')
            .filter({
                hasText: CODIGO
            })
            .first()
    ).toBeAttached();

    await page.locator('#gridBodegas [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1).click();

    await page.locator('#txtBodega_Descripcion .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtBodega_Descripcion .dx-texteditor-input'), NUEVA_DESCRIPCION, {
        reemplazar: false
    });

    await page.locator('#txtBodega_Responsable .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtBodega_Responsable .dx-texteditor-input'), 'nuevoresponsablebodega', {
        reemplazar: false
    });

    await page.locator('#txtBodega_ListaPrecios .dx-lookup-field').first().click();

    await page
        .locator('div')
        .filter({
            hasText: '1 - Precio 1'
        })
        .nth(9)
        .click();

    await page.locator('#txtBodega_Estado .dx-radiobutton-icon').first().click();

    await page
        .locator('#BtnActualizarBodega span')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(4000);
    await eliminarRegistroSiExiste(page, '#gridBodegas', CODIGO);
    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba Bodegas - Test Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiPosConfig.pagina);
    });

    test('Prueba Bodegas Happgi CRUD - Test Happgi', async ({ page }) => {
        await ejecutarPruebaBodegasHappgi(page, testHappgiPosConfig, ingresarAplicacion);
    });
});

test.describe('Prueba Bodegas - MiHappgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiPosConfig.pagina);
    });

    test('Prueba Bodegas Happgi CRUD - MiHappgi', async ({ page }) => {
        await ejecutarPruebaBodegasHappgi(page, miHappgiPosConfig, ingresarAplicacionMiHappgi);
    });
});
