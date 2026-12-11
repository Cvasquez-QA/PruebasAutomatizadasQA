import { miHappgiNominaConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiLiteNominaConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import {
    test,
    expect,
    abrirMaestros,
    cerrarSesion,
    eliminarRegistroDesdeGrid,
    eliminarRegistroSiExiste,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    seleccionarOpcion,
    escribir,
    salirIframe
} from '../../../../../../Funciones/HelpersHappgiPW.js';
//En mi happgi no se han publicado unos cambios, por lo que la pruebas fallan

const CODIGO_BANCO = 'miBanco123';
const DESCRIPCION_BANCO = 'midescripcion';
const CONSECUTIVO = '1212';
const NUMERO_CUENTA = '24006124298';
const CUENTA_CONTABLE = 'ACTIVO';
const TIPO_CUENTA = 'Ahorros';
const ENTIDAD_FINANCIERA = 'BANCOLOMBIA';
const OPCION_GENERAL = 'GENERAL';
const FORMATO_BANCARIO = 'BancolombiaPAB';

async function ejecutarPrueba(page, config, ingresar) {
    await ingresar(page, config);
    await abrirMaestros(page, 'BANCOS');
    await eliminarRegistroSiExiste(page, '#gridBancos', CODIGO_BANCO);

    await page.locator('#gridBancos .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#txtBancos_Codigofoco'), CODIGO_BANCO, {
        reemplazar: false
    });

    await escribir(page.locator('#txtBancos_Descripcion .dx-texteditor-input'), DESCRIPCION_BANCO, {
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
                hasText: CODIGO_BANCO
            })
            .first()
    ).toBeAttached();

    await page.locator('#gridBancos [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1).click();

    await page.locator('#txtBancos_Consecutivo .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtBancos_Consecutivo .dx-texteditor-input'), CONSECUTIVO, {
        reemplazar: false
    });

    await page
        .locator('#txtBancos_AutoIncremento span')
        .filter({
            hasText: 'AutoIncremento'
        })
        .first()
        .click();

    await page.locator('#txtMaestroBancos_CuentaPCGA .dx-lookup-field').first().click();
    await seleccionarOpcion(page, CUENTA_CONTABLE);
    await page.locator('#txtMaestroBancos_CuentaNIIF .dx-lookup-field').first().click();
    await seleccionarOpcion(page, CUENTA_CONTABLE);
    await page.locator('#txtBancos_Tipo .dx-lookup-field').first().click();
    await seleccionarOpcion(page, TIPO_CUENTA);
    await page.locator('#txtBancos_NroCuenta .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtBancos_NroCuenta .dx-texteditor-input'), NUMERO_CUENTA, {
        reemplazar: false
    });

    await page.locator('#txtMaestroBancos_EntidadFin .dx-lookup-field').first().click();
    await seleccionarOpcion(page, ENTIDAD_FINANCIERA);
    await page.locator('#txtMaestroBancos_Tercero .dx-lookup-field').first().click();

    await escribir(page.locator('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input'), 'general', {
        reemplazar: false
    });

    await page.waitForTimeout(1500);
    await seleccionarOpcion(page, OPCION_GENERAL);
    await page.locator('#txtBancos_Formato .dx-lookup-field').first().click();
    await seleccionarOpcion(page, FORMATO_BANCARIO);
    await page.locator('#txtMaestroBancos_CCosto .dx-lookup-field').first().click();
    await seleccionarOpcion(page, OPCION_GENERAL);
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
    await salirIframe(page);
    await cerrarSesion(page);
}

test.describe('Prueba Bancos Happgi Nomina - Mi Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiNominaConfig.pagina);
    });

    test('Prueba Bancos - Mi Happgi', async ({ page }) => {
        await ejecutarPrueba(page, miHappgiNominaConfig, ingresarAplicacionMiHappgi);
    });
});

test.describe('Prueba Bancos Happgi Nomina - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteNominaConfig.pagina);
    });

    test('Prueba Bancos - Test HappgiLite', async ({ page }) => {
        await ejecutarPrueba(page, testHappgiLiteNominaConfig, ingresarAplicacion);
    });
});
