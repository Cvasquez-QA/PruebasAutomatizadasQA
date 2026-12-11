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
const CODIGO = 'mibanco123';

async function ejecutarPruebaBancoHappgiTest(page, config, ingresar) {
    await ingresar(page, config);
    await abrirMaestros(page, 'BANCOS');
    await eliminarRegistroSiExiste(page, '#gridBancos', CODIGO);
    await page.locator('#gridBancos .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#txtBancos_Codigofoco'), CODIGO, {
        reemplazar: false
    });

    await escribir(page.locator('#txtBancos_Descripcion .dx-texteditor-input'), 'midescripcion', {
        reemplazar: false
    });

    await page
        .locator('#BtnActualizarBanco span')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);

    await expect(
        page
            .locator('#gridBancos td')
            .filter({
                hasText: CODIGO
            })
            .first()
    ).toBeAttached();

    await page.locator('#gridBancos [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1).click();

    await page.locator('#txtBancos_Consecutivo .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtBancos_Consecutivo .dx-texteditor-input'), '1212', {
        reemplazar: false
    });

    await page
        .locator('#txtBancos_AutoIncremento span')
        .filter({
            hasText: 'AutoIncremento'
        })
        .first()
        .click();

    await page.locator('#txtMaestroBancos_CuentaPCGA div').first().click();

    await page
        .locator('div')
        .filter({
            hasText: '1 - ACTIVO'
        })
        .nth(9)
        .click();

    await page.locator('#txtMaestroBancos_CuentaNIIF div').first().click();

    await page
        .locator('div')
        .filter({
            hasText: '1 - ACTIVO'
        })
        .nth(19)
        .click();

    await page.locator('#txtBancos_Tipo div').first().click();

    await page
        .locator('div')
        .filter({
            hasText: 'Ahorros'
        })
        .nth(9)
        .click();

    await page.locator('#txtBancos_NroCuenta .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtBancos_NroCuenta .dx-texteditor-input'), '24006124298', {
        reemplazar: false
    });

    await page.locator('#txtMaestroBancos_EntidadFin .dx-lookup-field').first().click();

    await page
        .locator('div')
        .filter({
            hasText: '07 - BANCOLOMBIA'
        })
        .nth(9)
        .click();

    await page.locator('#txtMaestroBancos_Tercero .dx-lookup-field').first().click();

    await escribir(page.locator('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input'), 'general', {
        reemplazar: false
    });

    await page
        .locator('[data-bind="dxControlsDescendantBindings: true"] div')
        .filter({
            hasText: '0 - GENERAL'
        })
        .nth(8)
        .click();

    await page.locator('#txtBancos_Formato .dx-lookup-field').first().click();

    await page
        .locator('[data-bind="dxControlsDescendantBindings: true"] div')
        .filter({
            hasText: '4 - BancolombiaSAP'
        })
        .nth(8)
        .click();

    await page.locator('#txtMaestroBancos_CCosto .dx-lookup-field').first().click();

    await escribir(page.locator('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input'), 'general', {
        reemplazar: false
    });

    await page
        .locator('[data-bind="dxControlsDescendantBindings: true"] div')
        .filter({
            hasText: '0 - GENERAL'
        })
        .nth(8)
        .click();

    await page.locator('#txtBancos_Red .dx-radiobutton-icon').nth(1).click();

    await page
        .locator('#BtnActualizarBanco span')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(3000);
    await eliminarRegistroDesdeGrid(page, '#gridBancos');
    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba - Test Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiPosConfig.pagina);
    });

    test('Prueba Banco CRUD happgi test - Test Happgi', async ({ page }) => {
        await ejecutarPruebaBancoHappgiTest(page, testHappgiPosConfig, ingresarAplicacion);
    });
});

test.describe('Prueba - MiHappgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiPosConfig.pagina);
    });

    test('Prueba Banco CRUD happgi test - MiHappgi', async ({ page }) => {
        await ejecutarPruebaBancoHappgiTest(page, miHappgiPosConfig, ingresarAplicacionMiHappgi);
    });
});
