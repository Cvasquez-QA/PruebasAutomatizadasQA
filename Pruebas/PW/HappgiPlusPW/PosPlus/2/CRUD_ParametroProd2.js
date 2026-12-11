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
} from '../../../../../Funciones/HelpersHappgiPW.js';
import { testHappgiPosConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';
const CODIGO = 'pruebaCodigoModo';

async function ejecutarPruebaProdparametro2(page, config, ingresar) {
    await ingresar(page, config);
    await abrirMaestros(page, 'PARAMETROPROD2');
    //Se valida si está creado el registro y en caso de que si, lo elimina
    await eliminarRegistroSiExiste(page, '#gridProdParametro2', CODIGO);
    await page.locator('#gridProdParametro2 .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#txtStrIdPParametro2'), CODIGO, {
        reemplazar: false
    });

    await escribir(page.locator('#txtProdParametro2_Descripcion .dx-texteditor-input'), 'descModo', {
        reemplazar: false
    });

    await page
        .locator('#BtnGuardarProdParametro2 div')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page
        .locator('#gridProdParametro2 [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]')
        .nth(1)
        .click();

    await page.locator('#txtProdParametro2_Descripcion .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtProdParametro2_Descripcion .dx-texteditor-input'), 'nuevaDescModo', {
        reemplazar: false
    });

    await page
        .locator('#BtnGuardarProdParametro2 div')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);

    await expect(
        page
            .locator('#gridProdParametro2 td')
            .filter({
                hasText: 'nuevaDescModo'
            })
            .first(),
        'no se encontro el registro actualizado'
    ).toBeAttached();

    await eliminarRegistroDesdeGrid(page, '#gridProdParametro2');
    await cerrarPestana(page);
    await cerrarSesion(page);
    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba - Test Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiPosConfig.pagina);
    });

    test('Prueba CRUD ProdParametro2 - Test Happgi', async ({ page }) => {
        await ejecutarPruebaProdparametro2(page, testHappgiPosConfig, ingresarAplicacion);
    });
});

test.describe('Prueba - MiHappgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiPosConfig.pagina);
    });

    test('Prueba CRUD ProdParametro2 - MiHappgi', async ({ page }) => {
        await ejecutarPruebaProdparametro2(page, miHappgiPosConfig, ingresarAplicacionMiHappgi);
    });
});
