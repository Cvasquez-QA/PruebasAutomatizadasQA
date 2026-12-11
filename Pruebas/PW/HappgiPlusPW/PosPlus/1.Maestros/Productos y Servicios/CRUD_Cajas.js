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

const CODIGO = 'miCaja123';

async function ejecutarPruebaCajasTesthappgi(page, config, ingresar) {
    await ingresar(page, config);
    await abrirMaestros(page, 'CAJAS');
    await eliminarRegistroSiExiste(page, '#gridCajas', CODIGO);
    await page.locator('#gridCajas .dx-icon.dx-icon-add').first().click();
    await page.waitForTimeout(3000);

    await escribir(page.locator('#txtCajas_StrIdCaja'), CODIGO, {
        reemplazar: false
    });

    await escribir(page.locator('#txtCajas_StrDescripcion .dx-texteditor-input'), 'descCajaPos', {
        reemplazar: false
    });

    await escribir(page.locator('#txtCajas_IntTopeRetiro .dx-texteditor-input'), '5000000', {
        reemplazar: false
    });

    await escribir(page.locator('#txtCajas_IntValorTope .dx-texteditor-input'), '5000000', {
        reemplazar: false
    });

    await page.locator('#txtCajas_IntEstado .dx-switch-handle').first().dblclick();

    await escribir(page.locator('#txtCajas_StrPlacaCaja .dx-texteditor-input'), 'miPlacaCaja123', {
        reemplazar: false
    });

    await escribir(page.locator('#txtCajas_StrUbicacionCaja .dx-texteditor-input'), 'miUbicacion123', {
        reemplazar: false
    });

    await escribir(page.locator('#txtCajas_StrTipoCaja .dx-texteditor-input'), 'miTipo1', {
        reemplazar: false
    });

    await page
        .locator('#BtnGuardarCajas span')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.locator('#gridUsuariosCaja .dx-icon.dx-icon-edit-button-addrow').first().click();
    await page.locator('#gridUsuariosCaja .dx-dropdowneditor-icon').nth(1).click();

    await escribir(page.locator('#gridUsuariosCaja .dx-texteditor-input').nth(1), 'cvasquez', {
        reemplazar: false
    });

    await page.waitForTimeout(2000);

    await page
        .locator('.dx-item-content')
        .filter({
            hasText: 'cvasquez'
        })
        .first()
        .click();

    await page.locator('#gridUsuariosCaja .dx-link.dx-link-save.dx-icon-save.dx-link-icon').first().click();
    await page.locator('#tabs_Cajas_Vendedores').first().click();
    await page.locator('#gridVendedoresCaja .dx-icon.dx-icon-edit-button-addrow').first().click();

    await escribir(page.locator('#gridVendedoresCaja .dx-texteditor-input').nth(1), 'GENERAL', {
        reemplazar: false
    });

    await page.waitForTimeout(2000);

    await page
        .locator('.dx-item-content')
        .filter({
            hasText: '0 - GENERAL'
        })
        .first()
        .click();

    await page.locator('#gridVendedoresCaja .dx-link.dx-link-save.dx-icon-save.dx-link-icon').first().click();

    await page
        .locator('#BtnGuardarCajas div')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(3000);

    await expect(
        page
            .locator('#gridCajas td')
            .filter({
                hasText: '5.000.000'
            })
            .first(),
        'No se creó el registro'
    ).toBeAttached();

    await page.waitForTimeout(2000);
    await page.locator('#gridCajas [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1).click();
    await page.locator('#Cajas_StrDescripcion').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#Cajas_StrDescripcion'), 'nuevaDesc', {
        reemplazar: false
    });

    await page.locator('#txtCajas_IntTopeRetiro .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtCajas_IntTopeRetiro .dx-texteditor-input'), '8000000', {
        reemplazar: false
    });

    await page.locator('#txtCajas_IntValorTope .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtCajas_IntValorTope .dx-texteditor-input'), '4000000', {
        reemplazar: false
    });

    await page.waitForTimeout(10000);
    await page.locator('#gridUsuariosCaja .dx-link.dx-link-delete.dx-icon-trash.dx-link-icon').first().click();
    await page.waitForTimeout(2000);
    await page.locator('[data-bind="dxControlsDescendantBindings: true"] .dx-button-content').first().click();
    await page.waitForTimeout(3000);
    await page.locator('#tabs_Cajas_Vendedores').first().click();
    await page.locator('#gridVendedoresCaja .dx-link.dx-link-delete.dx-icon-trash.dx-link-icon').first().click();
    await page.waitForTimeout(1500);
    await page.locator('[data-bind="dxControlsDescendantBindings: true"] .dx-button-content').first().click();
    await page.waitForTimeout(3000);

    await page
        .locator('#BtnGuardarCajas span')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);

    await expect(
        page
            .locator('#gridCajas td')
            .filter({
                hasText: '4.000.000'
            })
            .first(),
        'No se ACTUALIZO el registro'
    ).toBeAttached();

    await eliminarRegistroDesdeGrid(page, '#gridCajas');
    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba - Test Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiPosConfig.pagina);
    });

    test('Prueba CRUD Cajas TestHappgi - Test Happgi', async ({ page }) => {
        await ejecutarPruebaCajasTesthappgi(page, testHappgiPosConfig, ingresarAplicacion);
    });
});

test.describe('Prueba - MiHappgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiPosConfig.pagina);
    });

    test('Prueba CRUD Cajas TestHappgi - MiHappgi', async ({ page }) => {
        await ejecutarPruebaCajasTesthappgi(page, miHappgiPosConfig, ingresarAplicacionMiHappgi);
    });
});
