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

const CODIGO = 'pruebaCodigoParametro1';

async function ejecutarPruebaParametro1Testerp(page, config, ingresar) {
    await ingresar(page, config);
    await abrirMaestros(page, 'PARAMETRO1');
    await eliminarRegistroSiExiste(page, '#gridPOSParametro1', CODIGO);
    await page.waitForTimeout(2000);
    await page.locator('#gridPOSParametro1 .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#POSParametro1_StrIdParametro'), CODIGO, {
        reemplazar: false
    });

    await escribir(page.locator('#txtPOSParametro1_StrDescripcion .dx-texteditor-input'), 'descParametro1', {
        reemplazar: false
    });

    await page
        .locator('#BtnGuardarPOSParametro1 div')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);

    await page
        .locator('#gridPOSParametro1 [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]')
        .nth(1)
        .click();

    await page.locator('#txtPOSParametro1_StrDescripcion').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtPOSParametro1_StrDescripcion'), 'nuevaDescParametro1', {
        reemplazar: false
    });

    await page
        .locator('#BtnGuardarPOSParametro1 div')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);

    await expect(
        page
            .locator('#gridPOSParametro1 td')
            .filter({
                hasText: 'nuevaDescParametro1'
            })
            .first(),
        'no se encontro el registro actualizado'
    ).toBeAttached();

    await eliminarRegistroDesdeGrid(page, '#gridPOSParametro1');
    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba - Test Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiPosConfig.pagina);
    });

    test('Prueba CRUD Parametro1 TESTERP - Test Happgi', async ({ page }) => {
        await ejecutarPruebaParametro1Testerp(page, testHappgiPosConfig, ingresarAplicacion);
    });
});

test.describe('Prueba - MiHappgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiPosConfig.pagina);
    });

    test('Prueba CRUD Parametro1 TESTERP - MiHappgi', async ({ page }) => {
        await ejecutarPruebaParametro1Testerp(page, miHappgiPosConfig, ingresarAplicacionMiHappgi);
    });
});
