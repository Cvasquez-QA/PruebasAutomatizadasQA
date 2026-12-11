import {
    test,
    expect,
    abrirMaestros,
    cerrarPestana,
    cerrarSesion,
    ingresarAplicacion,
    eliminarRegistroDesdeGrid,
    ingresarAplicacionMiHappgi,
    escribir,
    existe
} from '../../../../../Funciones/HelpersHappgiPW.js';
import { testHappgiPosConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';
const CODIGO = 'pruebaCodigoParametro2';

async function ejecutarPruebaParametro2Testerp(page, config, ingresar) {
    await ingresar(page, config);
    await abrirMaestros(page, 'PARAMETRO2')
        //Se valida si está creado el registro y en caso de que si, lo elimina
        .typeText('#gridPOSParametro2 .dx-texteditor-input', CODIGO)
        .wait(2000);
    if (
        await existe(
            page.locator('#gridPOSParametro2 td').filter({
                hasText: CODIGO
            })
        )
    ) {
        await eliminarRegistroDesdeGrid(page, '#gridPOSParametro2');
    }
    await page.locator('#gridPOSParametro2 .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#POSParametro2_StrIdParametro'), CODIGO, {
        reemplazar: false
    });

    await escribir(page.locator('#txtPOSParametro2_StrDescripcion .dx-texteditor-input'), 'descParametro2', {
        reemplazar: false
    });

    await page
        .locator('#BtnGuardarPOSParametro2 div')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);

    await page
        .locator('#gridPOSParametro2 [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]')
        .nth(1)
        .click();

    await page.locator('#txtPOSParametro2_StrDescripcion').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtPOSParametro2_StrDescripcion'), 'nuevaDescParametro2', {
        reemplazar: false
    });

    await page
        .locator('#BtnGuardarPOSParametro2 div')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await expect(
        page
            .locator('#gridPOSParametro2 td')
            .filter({
                hasText: 'nuevaDescParametro2'
            })
            .first(),
        'no se encontro el registro actualizado'
    ).toBeAttached();

    await eliminarRegistroDesdeGrid(page, '#gridPOSParametro2');
    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba - Test Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiPosConfig.pagina);
    });

    test('Prueba CRUD Parametro2 testErp - Test Happgi', async ({ page }) => {
        await ejecutarPruebaParametro2Testerp(page, testHappgiPosConfig, ingresarAplicacion);
    });
});

test.describe('Prueba - MiHappgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiPosConfig.pagina);
    });

    test('Prueba CRUD Parametro2 testErp - MiHappgi', async ({ page }) => {
        await ejecutarPruebaParametro2Testerp(page, miHappgiPosConfig, ingresarAplicacionMiHappgi);
    });
});
