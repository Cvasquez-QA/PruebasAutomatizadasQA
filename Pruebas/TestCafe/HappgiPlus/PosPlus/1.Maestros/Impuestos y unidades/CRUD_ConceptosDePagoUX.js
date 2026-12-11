import { Selector } from 'testcafe';
import { abrirMaestros, cerrarPestana, cerrarSesion, eliminarRegistroSiExiste, ingresarAplicacion, eliminarRegistroDesdeGrid, ingresarAplicacionMiHappgi } from '../../../../../../Funciones/HelpersHappgi.js';
import { testHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
const CODIGO = 'micodigoconceptopago123';

async function ejecutarPruebaConceptoDePagoTesthappgi(t, config, ingresar) {
    await ingresar(t, config);
    await abrirMaestros(t, 'CONCEPTOS PAGO');
    await eliminarRegistroSiExiste(t, '#gridConceptosPago', CODIGO)
        await t
        .click('#gridConceptosPago .dx-icon.dx-icon-add')
    //Se ingresa la información para la creación del concepto de pago
        .typeText('#txtStrIdConceptoPagofoco', CODIGO)
        .typeText('#txtConceptoPago_Descripcion .dx-texteditor-input', 'midescripcionconceptopago')
        .click(Selector('#txtConceptoPago_Tipo .dx-lookup-field'))
        .click(Selector('.dx-item-content').withText('1 - Pago'))
        .typeText('#txtConceptoPago_Valor .dx-texteditor-input', '999999999999')
        .click('#txtMaestroConceptosPago_CuentaPCGA .dx-lookup-field')
        .typeText(Selector('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input'),'pcga')
        .wait(2000)
        .click(Selector('.dx-item-content').withText('1 - ACTIVO PCGA'))
        .click('#txtMaestroConceptosPago_CuentaNIIF .dx-lookup-field')
        .typeText(Selector('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input'),'niif')
        .wait(2000)
        .click(Selector('.dx-item-content').withText('1 - ACTIVO NIIF'))
        .click('#txtConceptosPago_ActualizaValor .dx-checkbox-icon')
        .click(Selector('#txtConceptosPago_IntCartera span').withText('Actualiza Cartera'))
        .click('#txtConceptosPago_ValidaSaldoCartera .dx-checkbox-icon')
        .click(Selector('#txtConceptoPago_Operacion .dx-radiobutton-icon'))
        .click(Selector('#BtnActualizarConceptosPago div').withText('Guardar'))
    //Se valida la creación
        .wait(2000)
        .expect(Selector('#gridConceptosPago td').withText(CODIGO).exists).ok()
    //Se edita
        .click(Selector('#gridConceptosPago [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1))
         //Se inserta la información para actualizar el concepto pago
        .click('#txtConceptoPago_Descripcion .dx-texteditor-input')
        .pressKey('ctrl+a')
        .pressKey('backspace')
        .typeText('#txtConceptoPago_Descripcion .dx-texteditor-input', 'miNUEVAdescripcionconceptopago')
        .click(Selector('#txtConceptoPago_Tipo .dx-lookup-field'))
        .click(Selector('.dx-item-content').withText('Deducción'))
        .click('#txtConceptosPago_IntCartera .dx-checkbox-icon')
        .click('#txtConceptosPago_ActualizaValor .dx-checkbox-icon')
        .click('#BtnActualizarConceptosPago .dx-icon.dx-icon-save')
    //Se elimina
        .wait(2000);
    await eliminarRegistroDesdeGrid(t, '#gridConceptosPago');
    await cerrarPestana(t);
    await cerrarSesion(t);

}

fixture `Prueba - Test Happgi`
    .page(testHappgiPosConfig.pagina);

test('Prueba Concepto de pago CRUD testhappgi - Test Happgi', async t => {
    await ejecutarPruebaConceptoDePagoTesthappgi(t, testHappgiPosConfig, ingresarAplicacion);
});

fixture `Prueba - MiHappgi`
    .page(miHappgiPosConfig.pagina);

test('Prueba Concepto de pago CRUD testhappgi - MiHappgi', async t => {
    await ejecutarPruebaConceptoDePagoTesthappgi(t, miHappgiPosConfig, ingresarAplicacionMiHappgi);
});
