import { Selector } from 'testcafe';
import { abrirMovimientoPos, cerrarPestana, cerrarSesion, ingresarAplicacion, ingresarAplicacionMiHappgi } from '../../../../../../Funciones/HelpersHappgi.js';
import { testHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';


const TX_PV = '0101 - PRUEBA FACTURA PV';
const FILTRO_TERCERO = 'hgi';
const PRODUCTO = '010203';

async function ejecutarPruebaPuntoDeVentaTemporal(t, config, ingresar) {
    await ingresar(t, config);
    await abrirMovimientoPos(t, 'PUNTO DE VENTA');
    await t
        .wait(2000)
        .click('#modalPuntoDeVenta_Caja .dx-lookup-field')
        .click(Selector('[data-bind="dxControlsDescendantBindings: true"] div').withText(config.caja).nth(8))
        .click(Selector('#PuntoDeVenta_ModalSeleccionarCaja_BtnIngresar span').withText('Ingresar'))
        .wait(6000);

    const button = Selector('#PuntoDeVenta_BtnEliminarDocumento span');
    if (await button.visible) {
        await t
            .click(Selector('#PuntoDeVenta_BtnEliminarDocumento span').withText('Eliminar'))
            .click(Selector('button').withText('Aceptar'));
    }

    await t
        .click('#PuntoDeVenta_Transaccion .dx-lookup-field')
        .click(Selector('.dx-item.dx-list-item div').withText(TX_PV))
        .click('#PuntoDeVenta_BtnGuardarDocumento .dx-icon.dx-icon-save')
        .wait(1500)
        .click(Selector('#PuntoDeVenta_Tercero div'))
        .typeText(Selector('[data-bind="dxControlsDescendantBindings: true"] div'), FILTRO_TERCERO)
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

    var stringValue = Selector('#PuntoDeVenta_ModalPagoDocumento_PagoTotal .dx-texteditor-input');
    var strPrecio = await stringValue.value;
    var precioLimpio = strPrecio.replace(/\./g, '');
    await t
        .wait(4000)
        .typeText((Selector('#txtPuntoDeVentaPagoPos_Detalle_Valor_cursor_1')), precioLimpio)
        .pressKey('enter')
        .wait(2000)
        .click(Selector('#PuntoDeVenta_ModalPagoDocumento_BtnAceptar span').withText('Finalizar'))
        .wait(8000)
        .click(Selector('#PuntoDeVenta_BtnSalirFullPantalla .dx-icon.dx-icon-fullscreen'))
        .wait(2000)
        .click(Selector('#PuntoDeVenta_BtnSalir div').withText('Salir'))
        .wait(3000);
    await cerrarPestana(t);
    await cerrarSesion(t);

}

fixture `Prueba Punto de Venta - Test Happgi`
    .page(testHappgiPosConfig.pagina);

test('Prueba CRUD Punto de venta Temporal - Test Happgi', async t => {
    await ejecutarPruebaPuntoDeVentaTemporal(t, testHappgiPosConfig, ingresarAplicacion);
});

fixture `Prueba Punto de Venta - MiHappgi`
    .page(miHappgiPosConfig.pagina);

test('Prueba CRUD Punto de venta Temporal - MiHappgi', async t => {
    await ejecutarPruebaPuntoDeVentaTemporal(t, miHappgiPosConfig, ingresarAplicacionMiHappgi);
});
