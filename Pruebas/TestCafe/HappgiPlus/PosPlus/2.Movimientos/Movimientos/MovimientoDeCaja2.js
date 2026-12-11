import { Selector } from 'testcafe';
import { cerrarPestana, cerrarSesion, ingresarAplicacion, ingresarAplicacionMiHappgi } from '../../../../../../Funciones/HelpersHappgi.js';
import { testHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
const PRODUCTO = '010202';
const CAJA_TEXTO = '10 - Caja Automatizacion';

async function ejecutarPruebaValoresLuegoDeUn(t, config, ingresar) {
    await ingresar(t, config);
    await t
        .click(Selector('a').withText('Movimiento'))
        .click(Selector('span').withText('MOVIMIENTOS DE CAJA'))
        .wait(10000)
        .switchToIframe(Selector('iframe').withAttribute('id', /^iframe_tab_/))
        .wait(1500)
        .click('#txtMovimientosCaja_StrIdCaja .dx-lookup-field')
        .click(Selector('[data-bind="dxControlsDescendantBindings: true"] div').withText(CAJA_TEXTO).nth(8))
        .wait(2000);

    const precioRetiros = parseInt(await Selector('#PnlGridMovimientosCaja .text-danger.dx-texteditor-input').innerText);
    const precioVentas = parseInt(await Selector('#PnlGridMovimientosCaja .text-green.dx-texteditor-input').innerText);
    const precioBase = parseInt(await Selector('#PnlGridMovimientosCaja .dx-texteditor-input').nth(5).innerText);
    const precioSaldo = parseInt(await Selector('#PnlGridMovimientosCaja .dx-texteditor-input').nth(8).innerText);

    await t
        .wait(4000)
        .expect(precioSaldo).notEql(0)
        .expect(precioSaldo).eql(precioBase + precioVentas + (-precioRetiros), 'el calculo no es correcto');
    await cerrarPestana(t);

    await t
        .click(Selector('a').withText('Movimiento'))
        .click(Selector('a').withText('PUNTO DE VENTA'))
        .wait(10000)
        .switchToIframe(Selector('iframe').withAttribute('id', /^iframe_tab_/))
        .wait(1500)
        .wait(2000)
        .click('#modalPuntoDeVenta_Caja .dx-lookup-field')
        .click(Selector('[data-bind="dxControlsDescendantBindings: true"] div').withText(CAJA_TEXTO).nth(8))
        .click(Selector('#PuntoDeVenta_ModalSeleccionarCaja_BtnIngresar span').withText('Ingresar'))
        .wait(6000);

    const button = Selector('#PuntoDeVenta_BtnEliminarDocumento span');
    if (await button.visible) {
        await t
            .click(Selector('#PuntoDeVenta_BtnEliminarDocumento span').withText('Eliminar'))
            .click(Selector('button').withText('Aceptar').nth(1));
    }

    await t
        .click('#PuntoDeVenta_Transaccion .dx-lookup-field')
        .click(Selector('.dx-item.dx-list-item div').withText('01PV - PRUEBA FACTURA PV'))
        .click('#PuntoDeVenta_BtnGuardarDocumento .dx-icon.dx-icon-save')
        .wait(1500)
        .click(Selector('#PuntoDeVenta_Tercero div'))
        .typeText(Selector('[data-bind="dxControlsDescendantBindings: true"] div'), 'hgi')
        .click(Selector('#PuntoDeVenta_BtnGuardarDocumento span').withText('Guardar'))
        .wait(3000)
        .typeText('#txtPuntoDeVenta_Detalle_Producto_cursor_1', PRODUCTO)
        .wait(1500)
        .pressKey('enter')
        .click(Selector('.dx-icon.dx-icon-check'))
        .wait(4000)
        .click(Selector('#PuntoDeVenta_BtnGuardarDocumento span').withText('Guardar'))
        .wait(3000)
        .click(Selector('#PuntoDeVenta_BtnPago span'));

    const precioLimpio = (await Selector('#PuntoDeVenta_ModalPagoDocumento_PagoTotal .dx-texteditor-input').value).replace(/\./g, '');
    const precioDoc = parseInt(precioLimpio);

    await t
        .wait(4000)
        .typeText(Selector('#txtPuntoDeVentaPagoPos_Detalle_Valor_cursor_1'), precioLimpio)
        .pressKey('enter')
        .wait(2000)
        .click(Selector('#PuntoDeVenta_ModalPagoDocumento_BtnAceptar span').withText('Finalizar'))
        .wait(8000)
        .click(Selector('#PuntoDeVenta_BtnSalirFullPantalla .dx-icon.dx-icon-fullscreen'))
        .wait(2000)
        .click(Selector('#PuntoDeVenta_BtnSalir div').withText('Salir'))
        .wait(3000);
    await cerrarPestana(t);

    await t
        .click(Selector('a').withText('Movimiento'))
        .click(Selector('span').withText('MOVIMIENTOS DE CAJA'))
        .wait(10000)
        .switchToIframe(Selector('iframe').withAttribute('id', /^iframe_tab_/))
        .wait(1500)
        .click('#txtMovimientosCaja_StrIdCaja .dx-lookup-field')
        .click(Selector('[data-bind="dxControlsDescendantBindings: true"] div').withText(CAJA_TEXTO).nth(8))
        .wait(8000);

    const precioSaldoFinal = parseInt(await Selector('#PnlGridMovimientosCaja .dx-texteditor-input').nth(8).innerText);

    await t.expect(precioSaldoFinal).eql(precioSaldo + precioDoc, 'el calculo no es correcto');
    await cerrarPestana(t);
    await cerrarSesion(t);

}

fixture `Prueba Movimiento de Caja - Test Happgi`
    .page(testHappgiPosConfig.pagina);

test('Prueba valores luego de un documento - Test Happgi', async t => {
    await ejecutarPruebaValoresLuegoDeUn(t, testHappgiPosConfig, ingresarAplicacion);
});

fixture `Prueba Movimiento de Caja - MiHappgi`
    .page(miHappgiPosConfig.pagina);

test('Prueba valores luego de un documento - MiHappgi', async t => {
    await ejecutarPruebaValoresLuegoDeUn(t, miHappgiPosConfig, ingresarAplicacionMiHappgi);
});
