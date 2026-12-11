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
const CODIGO = 'pruebaCodigoEstacionalidad';

async function ejecutarPruebaParametroprod3(page, config, ingresar) {
    await ingresar(page, config);
    await abrirMaestros(page, 'PARAMETROPROD3');
    //Se valida si está creado el registro y en caso de que si, lo elimina;
    await eliminarRegistroSiExiste(page, '#gridProdParametro3', CODIGO);
    await page.locator('#gridProdParametro3 .dx-icon.dx-icon-add').first().click();
    await page.waitForTimeout(2000);

    await escribir(page.locator('#txtStrIdPParametro3'), CODIGO, {
        reemplazar: false
    });

    await escribir(page.locator('#txtProdParametro3_Descripcion .dx-texteditor-input'), 'descEstacionalidad', {
        reemplazar: false
    });

    await page
        .locator('#BtnGuardarProdParametro3 div')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page
        .locator('#gridProdParametro3 [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]')
        .nth(1)
        .click();

    await page.locator('#txtProdParametro3_Descripcion .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtProdParametro3_Descripcion .dx-texteditor-input'), 'nuevaDescEstacionalidad', {
        reemplazar: false
    });

    await page
        .locator('#BtnGuardarProdParametro3 div')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(1500);

    await expect(
        page
            .locator('#gridProdParametro3 td')
            .filter({
                hasText: 'nuevaDescEstacionalidad'
            })
            .first(),
        'no se encontro el registro actualizado'
    ).toBeAttached();

    await eliminarRegistroDesdeGrid(page, '#gridProdParametro3');
    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba - Test Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiPosConfig.pagina);
    });

    test('Prueba CRUD PARAMETROPROD3 - Test Happgi', async ({ page }) => {
        await ejecutarPruebaParametroprod3(page, testHappgiPosConfig, ingresarAplicacion);
    });
});

test.describe('Prueba - MiHappgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiPosConfig.pagina);
    });

    test('Prueba CRUD PARAMETROPROD3 - MiHappgi', async ({ page }) => {
        await ejecutarPruebaParametroprod3(page, miHappgiPosConfig, ingresarAplicacionMiHappgi);
    });
});
