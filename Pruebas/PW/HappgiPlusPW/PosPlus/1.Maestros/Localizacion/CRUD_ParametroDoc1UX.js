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

const CODIGO = 'codParametro1';
const DESCRIPCION = 'descParametro1';
const NUEVA_DESCRIPCION = 'NuevaDescParametro1';

async function ejecutarPruebaParametrodoc1Happgi(page, config, ingresar) {
    await ingresar(page, config);
    await abrirMaestros(page, 'PARAMETRO DOC 1');
    await eliminarRegistroSiExiste(page, '#gridDocParametro1', CODIGO);
    await page.locator('#gridDocParametro1 .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#DocParametro1_StrIdCodigo'), CODIGO, {
        reemplazar: false
    });

    await escribir(page.locator('#txtDocParametro1_StrDescripcion .dx-texteditor-input'), DESCRIPCION, {
        reemplazar: false
    });

    await page
        .locator('#BtnGuardarDocParametro1 div')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(4000);

    await expect(
        page
            .locator('#gridDocParametro1 td')
            .filter({
                hasText: CODIGO
            })
            .first()
    ).toBeAttached();

    await page
        .locator('#gridDocParametro1 [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]')
        .nth(1)
        .click();

    await page.locator('#DocParametro1_StrDescripcion').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#DocParametro1_StrDescripcion'), NUEVA_DESCRIPCION, {
        reemplazar: false
    });

    await page.locator('#BtnGuardarDocParametro1').first().click();
    await page.waitForTimeout(4000);
    await eliminarRegistroSiExiste(page, '#gridDocParametro1', CODIGO);
    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba ParametroDoc1 - Test Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiPosConfig.pagina);
    });

    test('Prueba ParametroDoc1 Happgi CRUD - Test Happgi', async ({ page }) => {
        await ejecutarPruebaParametrodoc1Happgi(page, testHappgiPosConfig, ingresarAplicacion);
    });
});

test.describe('Prueba ParametroDoc1 - MiHappgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiPosConfig.pagina);
    });

    test('Prueba ParametroDoc1 Happgi CRUD - MiHappgi', async ({ page }) => {
        await ejecutarPruebaParametrodoc1Happgi(page, miHappgiPosConfig, ingresarAplicacionMiHappgi);
    });
});
