import { Selector } from 'testcafe';
import { cerrarPestana, cerrarSesion, ingresarAplicacion, ingresarAplicacionMiHappgi } from '../../../../../../Funciones/HelpersHappgi.js';
import { testHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

async function ejecutarPruebaPedidos(t, config, ingresar) {
    await ingresar(t, config);
    await t 
    //Se ingresa a documentos
        .click(Selector('a').withText('Movimientos'))
        .click(Selector('a').withText('DOCUMENTOS'))
        .wait(1500)
        .switchToIframe(Selector('iframe').withAttribute('id', /^iframe_tab_/))
        .wait(1500)
    //Se adiciona un documento
        .click('#ListagridDocumentos .dx-icon.dx-icon-add')
        .click('#Documento_Transaccion .dx-lookup-field')
        .wait(3000)
        .click(Selector('div').withText('12 - PEDIDOS').nth(9))
        //.typeText('#txtDocumento_Fecha .dx-texteditor-input','2024-10-24')
        .click(Selector('#Documento_Tercero .dx-lookup-field'))    
        .click(Selector('div').withText('222222222222 - FINAL CONSUMIDOR').nth(9))
        .click('#txtDocumento_Fecha_Vence .dx-texteditor-input')
        .pressKey('ctrl+a')
        .pressKey('backspace')
        .typeText('#txtDocumento_Fecha_Vence .dx-texteditor-input', config.fecha)
        //.click(Selector('[data-bind="dxControlsDescendantBindings: true"] .dx-icon.dx-icon-chevronright'))
        //.click(Selector('[class^="dx-calendar-cell dx-calendar-other-view dx-calenda"] span').withText('1'))
        //.typeText('#txtDocumento_Descuento .dx-texteditor-input', '10')
        .click(Selector('#BtnGuardarDocumento span').withText('Guardar'))
        .wait(3000)
    //Se crean lineas productos
        //1er producto
        .click('#txtDocumento_Detalle_Producto_1 .dx-icon.dx-icon-search')
        .doubleClick(Selector('#gridF4Productos td').withText('01'))
        .typeText('#txtDocumento_Detalle_Cantidad_cursor_1', '10')
        .click('#txtDocumento_Detalle_Boton_1 .dx-icon.dx-icon-check')
        //2do producto
        .click('#txtDocumento_Detalle_Producto_2 .dx-icon.dx-icon-search')
        .doubleClick(Selector('#gridF4Productos td').withText('02'))
       // .typeText('#txtDocumento_Detalle_Cantidad_cursor_2', '20')
        .click('#txtDocumento_Detalle_Boton_2 .dx-button-content')
        //3er producto
        .click('#txtDocumento_Detalle_Producto_3 .dx-icon.dx-icon-search')
        .doubleClick(Selector('#gridF4Productos td').withText('03'))
        .typeText('#txtDocumento_Detalle_Cantidad_cursor_3', '3')
        .click('#txtDocumento_Detalle_Boton_3 .dx-icon.dx-icon-check')
        //4to producto
        .click('#txtDocumento_Detalle_Producto_4 .dx-icon.dx-icon-search')
        .doubleClick(Selector('#gridF4Productos td').withText('04'))
        .typeText('#txtDocumento_Detalle_Cantidad_cursor_4', '40')
        .click('#txtDocumento_Detalle_Boton_4 .dx-icon.dx-icon-check')
        //5to producto
        .click('#txtDocumento_Detalle_Producto_5 .dx-icon.dx-icon-search')
        .doubleClick(Selector('#gridF4Productos td').withText('05'))
        .typeText('#txtDocumento_Detalle_Cantidad_cursor_5', '5')
        .click('#txtDocumento_Detalle_Boton_5 .dx-icon.dx-icon-check')
        
        .wait(3000)
        const numeroPedido = await (Selector('[data-ng-include^="\\\'/Views/Pages/Administrativo/Documentos/Documentos"] .form-control')).value;
        await t 
        .click(Selector('#TabsMenu .dx-icon.dx-icon-close'))
    //Se valida si ya se creó el pedido
        .click(Selector('a').withText('Movimientos'))
        .click(Selector('a').withText('DOCUMENTOS'))
        .wait(2000)
        .click('#filtros_Documento_NumeroDocumento .dx-texteditor-input')
        .pressKey('ctrl+a')
        .pressKey('backspace')
        .typeText('#filtros_Documento_NumeroDocumento .dx-texteditor-input',numeroPedido)
        .click(Selector('#PnlConsultaDocumentos span').withText('Consultar'))
        .wait(3000)
        .expect((Selector('td').withText(numeroPedido)).exists).ok('no se encuentra el pedido')
    //Se edita el pedido
        .click('#ListagridDocumentos [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]')
        .wait(4000)
        .click('#txtDocumento_Detalle_Cantidad_cursor_2')
        .pressKey('ctrl+a')
        .pressKey('backspace')
        .typeText('#txtDocumento_Detalle_Cantidad_cursor_2', '20')
        .pressKey('enter')
        .click('#txtDocumento_Detalle_Boton_2 .dx-icon.dx-icon-check')
    
        .click('#txtDocumento_Detalle_Cantidad_cursor_3')
        .pressKey('ctrl+a')
        .pressKey('backspace')
        .typeText('#txtDocumento_Detalle_Cantidad_cursor_3', '30')
        .pressKey('enter')    
        .click('#txtDocumento_Detalle_Boton_3 .dx-icon.dx-icon-check')
       
    
        .click('#txtDocumento_Detalle_Cantidad_cursor_5')
        .pressKey('ctrl+a')
        .pressKey('backspace')
        .typeText('#txtDocumento_Detalle_Cantidad_cursor_5', '50')
        .pressKey('enter')    
        .click('#txtDocumento_Detalle_Boton_5 .dx-icon.dx-icon-check')
       

        .click(Selector('#BtnGuardarDocumento div').withText('Guardar'))
        .click(Selector('#TabsMenu .dx-icon.dx-icon-close'))
        .wait(28000)
        .wait(3000)
//------------------------------
//Se crea el documento donde se van a cargar los pedidos

    //Se ingresa a documentos
        .click(Selector('a').withText('Movimientos'))
        .click(Selector('a').withText('DOCUMENTOS'))
    //Se adiciona un documento
        .click('#ListagridDocumentos .dx-icon.dx-icon-add')
        .click('#Documento_Transaccion .dx-lookup-field')
        .wait(3000)
        .click(Selector('div').withText('01 - FACTURA DE VENTA ELECTRÓNICA').nth(9))
        .click('#txtDocumento_Fecha_Vence .dx-texteditor-input')
        .pressKey('ctrl+a')
        .pressKey('backspace')
        .typeText('#txtDocumento_Fecha_Vence .dx-texteditor-input',config.fecha)
        .typeText('#txtDocumento_Descuento .dx-texteditor-input', '10')
        .click(Selector('#BtnGuardarDocumento span').withText('Guardar'))
        .wait(2000)
        const numeroDoc = await (Selector('[data-ng-include^="\\\'/Views/Pages/Administrativo/Documentos/Documentos"] .form-control')).value;
        await t 
        .click(Selector('#TabsMenu .dx-icon.dx-icon-close'))
    //Se valida si ya se creó el documento
        .click(Selector('a').withText('Movimientos'))
        .click(Selector('a').withText('DOCUMENTOS'))
        .wait(2000)
        .click('#filtros_Documento_NumeroDocumento .dx-texteditor-input')
        .pressKey('ctrl+a')
        .pressKey('backspace')
        .typeText('#filtros_Documento_NumeroDocumento .dx-texteditor-input',numeroDoc)
        .click(Selector('#PnlConsultaDocumentos span').withText('Consultar'))
        .wait(3000)
        .expect((Selector('td').withText('SETP - '+numeroDoc)).exists).ok('no se encuentra el documento')
        .wait(3000)
//'Prueba carga pedido docu'
    //SE CARGAN LOS PEDIDOS AL DOCUMENTO
        .click('#ListagridDocumentos [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]')
        .wait(4000)
        /*Con el F9
        .doubleClick('#txtDocumento')
        .pressKey('f9')
        .click('#Documento_Inicial_Pedido .dx-texteditor-input')
        .pressKey('ctrl+a')
        .pressKey('backspace')
        .typeText('#Documento_Inicial_Pedido .dx-texteditor-input', '12')
        .click(Selector('#Btn_Documento_Pedido_Aceptar span').withText('Aceptar'))
        .wait(2000)
        */
        //CON LA FLECHA:
        .click(Selector('#Documento_Pedido .dx-lookup-field'))
        .typeText(Selector('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input'),numeroPedido)
        .wait(2000)
        .click(Selector('div').withText(numeroPedido+' - '+numeroPedido).nth(9))
        .click('#Documento_Descargar_Pedido .dx-icon.dx-icon-download')
        .click(Selector('button').withText('Aceptar'))
       .wait(2000)
        .click(Selector('#BtnGuardarDocumento div').withText('Guardar'))
        .wait(2000)
        .click(Selector('#TabsMenu .dx-icon.dx-icon-close'))
        .wait(3000);
    await cerrarPestana(t);
    await cerrarSesion(t);

}

fixture `Prueba - Test Happgi`
    .page(testHappgiPosConfig.pagina);

test('Prueba Pedidos - Test Happgi', async t => {
    await ejecutarPruebaPedidos(t, testHappgiPosConfig, ingresarAplicacion);
});

fixture `Prueba - MiHappgi`
    .page(miHappgiPosConfig.pagina);

test('Prueba Pedidos - MiHappgi', async t => {
    await ejecutarPruebaPedidos(t, miHappgiPosConfig, ingresarAplicacionMiHappgi);
});
