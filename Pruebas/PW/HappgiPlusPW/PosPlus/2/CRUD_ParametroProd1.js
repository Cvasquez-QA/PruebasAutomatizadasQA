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
const CODIGO = 'pruebaCodigoEdicion';

async function ejecutarPruebaParametrop1Testerp(page, config, ingresar) {
    await ingresar(page, config);
    //Se ingresa al maestro de edicion
    await abrirMaestros(page, 'PARAMETROP1');
    //Se valida si está creado el registro y en caso de que si, lo elimina;
    await eliminarRegistroSiExiste(page, '#gridProdParametro1', CODIGO);
    await page.locator('#gridProdParametro1 .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#txtStrIdPParametro1'), CODIGO, {
        reemplazar: false
    });

    await escribir(page.locator('#txtProdParametro1_Descripcion .dx-texteditor-input'), 'descEdicion', {
        reemplazar: false
    });

    await page
        .locator('#BtnGuardarProdParametro1 div')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page
        .locator('#gridProdParametro1 [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]')
        .nth(1)
        .click();

    await page.locator('#ProdParametro1_StrDescripcion').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#ProdParametro1_StrDescripcion'), 'nuevaDescEdicion', {
        reemplazar: false
    });

    await page
        .locator('#BtnGuardarProdParametro1 div')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);

    await expect(
        page
            .locator('#gridProdParametro1 td')
            .filter({
                hasText: 'nuevaDescEdicion'
            })
            .first(),
        'no se encontro el registro actualizado'
    ).toBeAttached();

    await eliminarRegistroDesdeGrid(page, '#gridProdParametro1');
    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba - Test Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiPosConfig.pagina);
    });

    test('Prueba CRUD ParametroP1 testErp - Test Happgi', async ({ page }) => {
        await ejecutarPruebaParametrop1Testerp(page, testHappgiPosConfig, ingresarAplicacion);
    });
});

test.describe('Prueba - MiHappgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiPosConfig.pagina);
    });

    test('Prueba CRUD ParametroP1 testErp - MiHappgi', async ({ page }) => {
        await ejecutarPruebaParametrop1Testerp(page, miHappgiPosConfig, ingresarAplicacionMiHappgi);
    });
});
