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

const CODIGO = '3276';
const DESCRIPCION = 'MiDescripcionFormadepago';
const NUEVA_DESCRIPCION = 'minuevadescripcionformadepago';

async function ejecutarPruebaFormasDePagoHappgi(page, config, ingresar) {
    await ingresar(page, config);
    await abrirMaestros(page, 'FORMAS DE PAGO');
    await eliminarRegistroSiExiste(page, '#gridFormasPago', CODIGO);
    await page.locator('#gridFormasPago .dx-button-content').nth(1).click();
    await page.waitForTimeout(2000);

    await escribir(page.locator('#txtIntIdFormaPago'), CODIGO, {
        reemplazar: false
    });

    await escribir(page.locator('#txtFormaPago_Descripcion .dx-texteditor-input'), DESCRIPCION, {
        reemplazar: false
    });

    await page.locator('#txtFormaPago_Grupo .dx-lookup-field').first().click();

    await page
        .locator('div')
        .filter({
            hasText: '6 - Bono'
        })
        .nth(9)
        .click();

    await page.locator('#txt_lista_FormaPagoFPagoDian .dx-lookup-field').first().click();

    await page
        .locator('div')
        .filter({
            hasText: '71 - Bonos'
        })
        .nth(9)
        .click();

    await page.locator('#FormasPago_Banco .dx-lookup-field').first().click();

    await page
        .locator('.dx-list-item')
        .filter({
            hasText: 'GENERAL'
        })
        .first()
        .click();

    await page
        .locator('#BtnGuardarFormaPago span')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(3000);

    await expect(
        page
            .locator('#gridFormasPago td')
            .filter({
                hasText: CODIGO
            })
            .first()
    ).toBeAttached();

    await page.locator('#gridFormasPago [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1).click();

    await page.locator('#txtFormaPago_Descripcion .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtFormaPago_Descripcion .dx-texteditor-input'), NUEVA_DESCRIPCION, {
        reemplazar: false
    });

    await page.locator('#txtFormaPago_Consulta .dx-checkbox-icon').first().click();
    await page.locator('#FormasPago_Banco .dx-lookup-field').first().click();

    await page
        .locator('div')
        .filter({
            hasText: '0 - GENERAL'
        })
        .nth(9)
        .click();

    await page
        .locator('#BtnGuardarFormaPago div')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);
    await eliminarRegistroSiExiste(page, '#gridFormasPago', CODIGO);
    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba Formas de Pago - Test Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiPosConfig.pagina);
    });

    test('Prueba Formas de Pago Happgi CRUD - Test Happgi', async ({ page }) => {
        await ejecutarPruebaFormasDePagoHappgi(page, testHappgiPosConfig, ingresarAplicacion);
    });
});

test.describe('Prueba Formas de Pago - MiHappgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiPosConfig.pagina);
    });

    test('Prueba Formas de Pago Happgi CRUD - MiHappgi', async ({ page }) => {
        await ejecutarPruebaFormasDePagoHappgi(page, miHappgiPosConfig, ingresarAplicacionMiHappgi);
    });
});
