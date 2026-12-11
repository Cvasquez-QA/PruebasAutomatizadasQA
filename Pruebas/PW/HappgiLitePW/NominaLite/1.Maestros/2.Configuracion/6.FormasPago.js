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

const CODIGO_FORMA_PAGO = '3276';
const DESCRIPCION_FORMA_PAGO = 'descformapago';
const DESCRIPCION_EDITADA = 'minuevadescripcionformadepago';
const GRUPO_FORMA_PAGO = 'Efectivo';
const FORMA_PAGO_DIAN = 'Acuerdo mutuo';
const BANCO = 'BANCOLOMBIA';

async function ejecutarPrueba(page, config, ingresar) {
    await ingresar(page, config);
    await abrirMaestros(page, 'FORMASPAGO');
    await eliminarRegistroSiExiste(page, '#gridFormasPago', CODIGO_FORMA_PAGO);

    await page.locator('#gridFormasPago .dx-button-content').nth(1).click();

    await escribir(page.locator('#txtIntIdFormaPago'), CODIGO_FORMA_PAGO, {
        reemplazar: false
    });

    await escribir(page.locator('#txtFormaPago_Descripcion .dx-texteditor-input'), DESCRIPCION_FORMA_PAGO, {
        reemplazar: false
    });

    await page.locator('#txtFormaPago_Grupo .dx-lookup-field').first().click();
    await seleccionarOpcion(page, GRUPO_FORMA_PAGO);
    await page.locator('#txt_lista_FormaPagoFPagoDian .dx-lookup-field').first().click();
    await seleccionarOpcion(page, FORMA_PAGO_DIAN);
    await page.locator('#FormasPago_Banco .dx-lookup-field').first().click();
    await seleccionarOpcion(page, BANCO);
    await page.locator('#txtFormaPago_Consulta .dx-checkbox-icon').first().click();

    await page
        .locator('#BtnGuardarFormaPago span')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);

    await expect(
        page
            .locator('#gridFormasPago td')
            .filter({
                hasText: CODIGO_FORMA_PAGO
            })
            .first()
    ).toBeAttached();

    await page.locator('#gridFormasPago [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1).click();

    await page.locator('#txtFormaPago_Descripcion .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtFormaPago_Descripcion .dx-texteditor-input'), DESCRIPCION_EDITADA, {
        reemplazar: false
    });

    await page
        .locator('#BtnGuardarFormaPago div')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);
    await eliminarRegistroDesdeGrid(page, '#gridFormasPago');
    await salirIframe(page);
    await cerrarSesion(page);
}

test.describe('Prueba Formas de Pago Happgi Nomina - Mi Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiNominaConfig.pagina);
    });

    test('Prueba Forma de Pago Nom - Mi Happgi', async ({ page }) => {
        await ejecutarPrueba(page, miHappgiNominaConfig, ingresarAplicacionMiHappgi);
    });
});

test.describe('Prueba Formas de Pago Happgi Nomina - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteNominaConfig.pagina);
    });

    test('Prueba Forma de Pago Nom - Test HappgiLite', async ({ page }) => {
        await ejecutarPrueba(page, testHappgiLiteNominaConfig, ingresarAplicacion);
    });
});
