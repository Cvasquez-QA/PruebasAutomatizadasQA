import {
    test,
    expect,
    filtrarPor,
    seleccionarOpcion,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    abrirMaestros,
    eliminarRegistroSiExiste,
    cerrarSesion,
    cerrarPestana,
    eliminarRegistroDesdeGrid,
    escribir
} from '../../../../../../Funciones/HelpersHappgiPW.js';
import { miHappgiAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiLiteAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

const CODIGO = 'micodigoconceptopago123';
const DESCRIPCION = 'midescripcionconceptopago';
const OPCION_TIPO_PAGO = '1 - Pago';
const VALOR = '999999999999';
const FILTRO_PCGA = 'pcga';
const OPCION_CUENTA_PCGA = '1 - ACTIVO PCGA';
const FILTRO_NIIF = 'niif';
const OPCION_CUENTA_NIIF = '1 - ACTIVO NIIF';
const DESCRIPCION_EDIT = 'miNUEVAdescripcionconceptopago';
const OPCION_TIPO_DEDUCCION = 'Deducción';

async function ejecutarPrueba(page, config, ingresar) {
    await ingresar(page, config);
    await abrirMaestros(page, 'CONCEPTOS PAGO');
    await eliminarRegistroSiExiste(page, '#gridConceptosPago', CODIGO);
    await page.locator('#gridConceptosPago .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#txtStrIdConceptoPagofoco'), CODIGO, {
        reemplazar: false
    });

    await escribir(page.locator('#txtConceptoPago_Descripcion .dx-texteditor-input'), DESCRIPCION, {
        reemplazar: false
    });

    await page.locator('#txtConceptoPago_Tipo .dx-lookup-field').first().click();
    await seleccionarOpcion(page, OPCION_TIPO_PAGO);

    await escribir(page.locator('#txtConceptoPago_Valor .dx-texteditor-input'), VALOR, {
        reemplazar: false
    });

    await page.locator('#txtMaestroConceptosPago_CuentaPCGA .dx-lookup-field').first().click();

    await filtrarPor(page, FILTRO_PCGA);
    await page.waitForTimeout(2000);
    await seleccionarOpcion(page, OPCION_CUENTA_PCGA);
    await page.locator('#txtMaestroConceptosPago_CuentaNIIF .dx-lookup-field').first().click();

    await filtrarPor(page, FILTRO_NIIF);
    await page.waitForTimeout(2000);
    await seleccionarOpcion(page, OPCION_CUENTA_NIIF);
    await page.locator('#txtConceptosPago_ActualizaValor .dx-checkbox-icon').first().click();

    await page
        .locator('#txtConceptosPago_IntCartera span')
        .filter({
            hasText: 'Actualiza Cartera'
        })
        .first()
        .click();

    await page.locator('#txtConceptosPago_ValidaSaldoCartera .dx-checkbox-icon').first().click();
    await page.locator('#txtConceptoPago_Operacion .dx-radiobutton-icon').first().click();

    await page
        .locator('#BtnActualizarConceptosPago div')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);

    await expect(
        page
            .locator('#gridConceptosPago td')
            .filter({
                hasText: CODIGO
            })
            .first()
    ).toBeAttached();

    await page
        .locator('#gridConceptosPago [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]')
        .nth(1)
        .click();

    await page.locator('#txtConceptoPago_Descripcion .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtConceptoPago_Descripcion .dx-texteditor-input'), DESCRIPCION_EDIT, {
        reemplazar: false
    });

    await page.locator('#txtConceptoPago_Tipo .dx-lookup-field').first().click();
    await seleccionarOpcion(page, OPCION_TIPO_DEDUCCION);
    await page.locator('#txtConceptosPago_IntCartera .dx-checkbox-icon').first().click();
    await page.locator('#txtConceptosPago_ActualizaValor .dx-checkbox-icon').first().click();
    await page.locator('#BtnActualizarConceptosPago .dx-icon.dx-icon-save').first().click();
    await page.waitForTimeout(2000);
    await eliminarRegistroDesdeGrid(page, '#gridConceptosPago');
    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba Conceptos Pago - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteAdminConfig.pagina);
    });

    test('Prueba Conceptos Pago testHappgi CRUD - Test HappgiLite', async ({ page }) => {
        await ejecutarPrueba(page, testHappgiLiteAdminConfig, ingresarAplicacion);
    });

    // fixture `Prueba Conceptos Pago - MiHappgi`
    //     .page(miHappgiAdminConfig.pagina);

    // test('Prueba Conceptos Pago testHappgi CRUD - MiHappgi', async t => {
    //     await ejecutarPrueba(t, miHappgiAdminConfig, ingresarAplicacionMiHappgi);
    // });
});
