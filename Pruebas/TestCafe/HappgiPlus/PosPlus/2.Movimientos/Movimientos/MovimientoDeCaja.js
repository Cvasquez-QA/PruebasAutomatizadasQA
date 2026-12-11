import { Selector } from 'testcafe';
import { ingresarAplicacion, cerrarPestana, ingresarAplicacionMiHappgi } from '../../../../../../Funciones/HelpersHappgi.js';
import { testHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

async function ejecutarPruebaValoresLuegoDeUn(t, config, ingresar) {
   await ingresar(t, config);
    await t
        .click(Selector('a').withText('Movimiento'))    
        .click(Selector('span').withText('MOVIMIENTOS DE CAJA'))
        .wait(10000)
        .switchToIframe(Selector('iframe').withAttribute('id', /^iframe_tab_/))
        .wait(1500)
        .click('#txtMovimientosCaja_StrIdCaja .dx-lookup-field')
        .click(Selector('[data-bind="dxControlsDescendantBindings: true"] div').withText('10 - Caja Automatizacion').nth(8))
        .wait(2000)
      
 
        var stringValue = Selector('#PnlGridMovimientosCaja .text-danger.dx-texteditor-input');
        var precio = await stringValue.innerText
        const precioRetiros = parseInt(precio)

        var stringValue = Selector('#PnlGridMovimientosCaja .text-green.dx-texteditor-input');
        var precio = await stringValue.innerText
        const precioVentas= parseInt(precio);

        var stringValue = Selector('#PnlGridMovimientosCaja .dx-texteditor-input').nth(5);
        var precio = await stringValue.innerText
        const precioBase = parseInt(precio);

        var stringValue = Selector('#PnlGridMovimientosCaja .dx-texteditor-input').nth(8);
        var precio = await stringValue.innerText
        const precioSaldo = parseInt(precio);
        await t
        .wait(4000)
        .expect((precioSaldo)).notEql(0)
        .expect(precioSaldo).eql(precioBase+precioVentas+(-precioRetiros),'el calculo no es correcto');

    await cerrarPestana(t);
    await t
        .wait(3000)

//Luego se crea el documento (punto de venta)
        .click(Selector('a').withText('Movimiento'))
        .click(Selector('a').withText('PUNTO DE VENTA'))
        .wait(10000)
        .switchToIframe(Selector('iframe').withAttribute('id', /^iframe_tab_/))
        .wait(1500)
        //
        .wait(2000)
        .click('#modalPuntoDeVenta_Caja .dx-lookup-field')
        .click(Selector('[data-bind="dxControlsDescendantBindings: true"] div').withText('10 - Caja Automatizacion').nth(8))
        .click(Selector('#PuntoDeVenta_ModalSeleccionarCaja_BtnIngresar span').withText('Ingresar'))
        .wait(6000)
        //meterle el if
        const button = Selector('#PuntoDeVenta_BtnEliminarDocumento span');
        if(await button.visible){
            await t
             .click(Selector('#PuntoDeVenta_BtnEliminarDocumento span').withText('Eliminar'))
            .click(Selector('button').withText('Aceptar'))
        }
        await t
        
        .click('#PuntoDeVenta_Transaccion .dx-lookup-field')
        .click(Selector('.dx-item.dx-list-item div').withText('0101 - PRUEBA FACTURA PV'))
        .click('#PuntoDeVenta_BtnGuardarDocumento .dx-icon.dx-icon-save')
        .wait(1500)
        .click(Selector('#PuntoDeVenta_Tercero div'))
        .typeText(Selector('[data-bind="dxControlsDescendantBindings: true"] div'), 'hgi')
       // .click(Selector('.dx-item.dx-list-item div').withText('811021438 - HGI S.A.S'))
        .click(Selector('#PuntoDeVenta_BtnGuardarDocumento span').withText('Guardar'))
        .wait(3000)
         //Se crean lineas productos
        //1er producto
        .typeText('#txtPuntoDeVenta_Detalle_Producto_cursor_1', '010203')
        .wait(1500)
        .pressKey('enter')
        .click(Selector('.dx-icon.dx-icon-check'))
        .wait(4000)
       
        .click(Selector('#PuntoDeVenta_BtnGuardarDocumento span').withText('Guardar'))
        .wait(3000)

        .click(Selector('#PuntoDeVenta_BtnPago span'))    
        var stringValue = Selector('#PuntoDeVenta_ModalPagoDocumento_PagoTotal .dx-texteditor-input');
        var precio = await stringValue.innerText
        var strPrecio = await stringValue.value
        var precioLimpio = strPrecio.replace(/\./g, '');
        const precioDoc = parseInt(precio)
        await t 
        .wait(4000)
        .typeText((Selector('#txtPuntoDeVentaPagoPos_Detalle_Valor_cursor_1')), precioLimpio)
        .pressKey('enter')
        .wait(2000)
        .click(Selector('#PuntoDeVenta_ModalPagoDocumento_BtnAceptar span').withText('Finalizar'))
        .wait(8000)
        .click(Selector('#PuntoDeVenta_BtnSalirFullPantalla .dx-icon.dx-icon-fullscreen'))
        //se elimina el temporal
}

fixture `Prueba - Test Happgi`
    .page(testHappgiPosConfig.pagina);

test('Prueba valores luego de un documento - Test Happgi', async t => {
    await ejecutarPruebaValoresLuegoDeUn(t, testHappgiPosConfig, ingresarAplicacion);
});

fixture `Prueba - MiHappgi`
    .page(miHappgiPosConfig.pagina);

test('Prueba valores luego de un documento - MiHappgi', async t => {
    await ejecutarPruebaValoresLuegoDeUn(t, miHappgiPosConfig, ingresarAplicacionMiHappgi);
});
