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
const CODIGO = 'micodigoconceptopago123';

async function ejecutarPruebaConceptoDePagoTesthappgi(page, config, ingresar) {
    await ingresar(page, config);
    await abrirMaestros(page, 'CONCEPTOS PAGO');
    await eliminarRegistroSiExiste(page, '#gridConceptosPago', CODIGO);
    await page.locator('#gridConceptosPago .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#txtStrIdConceptoPagofoco'), CODIGO, {
        reemplazar: false
    });

    await escribir(page.locator('#txtConceptoPago_Descripcion .dx-texteditor-input'), 'midescripcionconceptopago', {
        reemplazar: false
    });

    await page.locator('#txtConceptoPago_Tipo .dx-lookup-field').first().click();

    await page
        .locator('.dx-item-content')
        .filter({
            hasText: '1 - Pago'
        })
        .first()
        .click();

    await escribir(page.locator('#txtConceptoPago_Valor .dx-texteditor-input'), '999999999999', {
        reemplazar: false
    });

    await page.locator('#txtMaestroConceptosPago_CuentaPCGA .dx-lookup-field').first().click();

    await escribir(page.locator('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input'), 'pcga', {
        reemplazar: false
    });

    await page.waitForTimeout(2000);

    await page
        .locator('.dx-item-content')
        .filter({
            hasText: '1 - ACTIVO PCGA'
        })
        .first()
        .click();

    await page.locator('#txtMaestroConceptosPago_CuentaNIIF .dx-lookup-field').first().click();

    await escribir(page.locator('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input'), 'niif', {
        reemplazar: false
    });

    await page.waitForTimeout(2000);

    await page
        .locator('.dx-item-content')
        .filter({
            hasText: '1 - ACTIVO NIIF'
        })
        .first()
        .click();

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

    await escribir(
        page.locator('#txtConceptoPago_Descripcion .dx-texteditor-input'),
        'miNUEVAdescripcionconceptopago',
        {
            reemplazar: false
        }
    );

    await page.locator('#txtConceptoPago_Tipo .dx-lookup-field').first().click();

    await page
        .locator('.dx-item-content')
        .filter({
            hasText: 'Deducción'
        })
        .first()
        .click();

    await page.locator('#txtConceptosPago_IntCartera .dx-checkbox-icon').first().click();
    await page.locator('#txtConceptosPago_ActualizaValor .dx-checkbox-icon').first().click();
    await page.locator('#BtnActualizarConceptosPago .dx-icon.dx-icon-save').first().click();
    await page.waitForTimeout(2000);
    await eliminarRegistroDesdeGrid(page, '#gridConceptosPago');
    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba - Test Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiPosConfig.pagina);
    });

    test('Prueba Concepto de pago CRUD testhappgi - Test Happgi', async ({ page }) => {
        await ejecutarPruebaConceptoDePagoTesthappgi(page, testHappgiPosConfig, ingresarAplicacion);
    });
});

test.describe('Prueba - MiHappgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiPosConfig.pagina);
    });

    test('Prueba Concepto de pago CRUD testhappgi - MiHappgi', async ({ page }) => {
        await ejecutarPruebaConceptoDePagoTesthappgi(page, miHappgiPosConfig, ingresarAplicacionMiHappgi);
    });
});
