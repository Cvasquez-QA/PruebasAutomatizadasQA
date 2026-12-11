import { Selector } from 'testcafe';
import { cerrarPestana, cerrarSesion, ingresarAplicacion, ingresarAplicacionMiHappgi } from '../../../../../../Funciones/HelpersHappgi.js';
import { testHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

async function ejecutarPruebaDocumentosTesterp(t, config, ingresar) {
   await ingresar(t, config);
        await t
        .click(Selector('a').withText('Movimiento'))
        .click(Selector('a').withText('DOCUMENTOS'))
        .wait(1500)
        .switchToIframe(Selector('iframe').withAttribute('id', /^iframe_tab_/))
        .wait(1500)
    //Se adiciona un documento
        .click('#ListagridDocumentos .dx-icon.dx-icon-add')
        .click('#Documento_Transaccion .dx-lookup-field')
        .wait(3000)
        .typeText(Selector('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input'), '9598')
        .wait(2000)
        .click(Selector('div').withText('9598 - Prueba Aut Documentos').nth(9))
        .click(Selector('#BtnGuardarDocumento span').withText('Guardar'))
            .click('#txtDocumento_Fecha_Vence .dx-texteditor-input')
            .pressKey('ctrl+a')
            .pressKey('backspace')
            const today = new Date();
            const formattedDate = today.toISOString().split('T')[0]; // yyyy-mm-dd
            await t
            .typeText('#txtDocumento_Fecha_Vence .dx-texteditor-input',formattedDate)
           .typeText('#txtDocumento_Descuento .dx-texteditor-input', '10')
        .click(Selector('#BtnGuardarDocumento span').withText('Guardar'))
        .wait(2000)
        const documento = Selector('#txtDocumento')
        const numero = await documento.value;
        await t 
    //Se crean lineas productos
        //1er producto
        .typeText('#txtDocumento_Detalle_Producto_cursor_1', '01QA')
        .pressKey('enter')
        .pressKey('enter')
        .typeText('#txtDocumento_Detalle_Cantidad_cursor_1', '1')
        .pressKey('enter')
        .click('#txtDocumento_Detalle_ValorUnitario_cursor_1')
        .pressKey('ctrl+a')
        .pressKey('backspace')
        .typeText('#txtDocumento_Detalle_ValorUnitario_cursor_1', '1000')
        //.pressKey('enter')
        .click('#txtDocumento_Detalle_Boton_1 .dx-icon.dx-icon-check')
        //2do producto
        .wait(3000)
        .expect(Selector('#txtDocumento_Detalle_Boton_1 .dx-icon.dx-icon-check').visible).notOk('Sigue en la primera línea')
        .typeText('#txtDocumento_Detalle_Producto_cursor_2', '02')
        .pressKey('enter')
        .pressKey('enter')
        .typeText('#txtDocumento_Detalle_Cantidad_cursor_2', '2')
        .pressKey('enter')
        .click('#txtDocumento_Detalle_ValorUnitario_cursor_2')
        .pressKey('ctrl+a')
        .pressKey('backspace')
        .typeText('#txtDocumento_Detalle_ValorUnitario_cursor_2', '2000')
        //.pressKey('enter')
        .click('#txtDocumento_Detalle_Boton_2 .dx-icon.dx-icon-check')
        //3er producto
        .wait(3000)
        .expect(Selector('#txtDocumento_Detalle_Boton_2 .dx-icon.dx-icon-check').visible).notOk('Sigue en la segunda línea')
        .typeText('#txtDocumento_Detalle_Producto_cursor_3', '03')
        .pressKey('enter')
        .pressKey('enter')
        .typeText('#txtDocumento_Detalle_Cantidad_cursor_3', '3')
        .pressKey('enter')
        .click('#txtDocumento_Detalle_ValorUnitario_cursor_3')
        .pressKey('ctrl+a')
        .pressKey('backspace')
        .typeText('#txtDocumento_Detalle_ValorUnitario_cursor_3', '3000')
        //.pressKey('enter')
        .click('#txtDocumento_Detalle_Boton_3 .dx-icon.dx-icon-check')
        //4to producto
        .wait(3000)
        .expect(Selector('#txtDocumento_Detalle_Boton_3 .dx-icon.dx-icon-check').visible).notOk('Sigue en la tercera línea')
        .typeText('#txtDocumento_Detalle_Producto_cursor_4', '04')
        .pressKey('enter')
        .pressKey('enter')
        .typeText('#txtDocumento_Detalle_Cantidad_cursor_4', '4')
        .pressKey('enter')
        .click('#txtDocumento_Detalle_ValorUnitario_cursor_4')
        .pressKey('ctrl+a')
        .pressKey('backspace')
        .typeText('#txtDocumento_Detalle_ValorUnitario_cursor_4', '4000')
        //.pressKey('enter')
        .click('#txtDocumento_Detalle_Boton_4 .dx-icon.dx-icon-check')
        .wait(1500)
        .click(Selector('#BtnGuardarDocumento span').withText('Guardar'))

        
        .click(Selector('#TabsMenu .dx-icon.dx-icon-close'))
        .wait(3000)
    //Se valida si ya se creó el documento
        .click(Selector('a').withText('Movimiento'))
        .click(Selector('a').withText('DOCUMENTOS'))
     
        .click(Selector('#ListagridDocumentos .dx-texteditor-input').nth(1))
        .pressKey('ctrl+a')
        .pressKey('backspace')
        .typeText(Selector('#ListagridDocumentos .dx-texteditor-input'),('9598'))
        .wait(2000)
        .typeText(Selector('#ListagridDocumentos .dx-texteditor-input').nth(1),(numero))
        .wait(3000)
        .expect(Selector('td').withText(numero).exists).ok('no se encuentra el documento')
        .wait(3000)
        .click('#ListagridDocumentos [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]')
        
        await t
        .wait(3000)
    //Se edita el documento
        .click('#txtDocumento_Detalle_Cantidad_cursor_1')
        .pressKey('ctrl+a')
        .pressKey('backspace')
        .typeText('#txtDocumento_Detalle_Cantidad_cursor_1', '2')
        .pressKey('enter')
        .click('#txtDocumento_Detalle_Boton_1 .dx-icon.dx-icon-check')
        .wait(4000)
        .click('#txtDocumento_Detalle_Cantidad_cursor_2')
        .pressKey('ctrl+a')
        .pressKey('backspace')
        .typeText('#txtDocumento_Detalle_Cantidad_cursor_2', '3')
        .pressKey('enter')    
        .click('#txtDocumento_Detalle_Boton_2 .dx-icon.dx-icon-check')
        .wait(4000)
        .click(Selector('#BtnGuardarDocumento div').withText('Guardar'))
        .click(Selector('#TabsMenu .dx-icon.dx-icon-close'))
        .wait(3000)
    //Se elimina el documento
        .click(Selector('a').withText('Movimiento'))
        .click(Selector('span').withText('DOCUMENTOS'))
      
        .click(Selector('#ListagridDocumentos .dx-texteditor-input').nth(1))
        .pressKey('ctrl+a')
        .pressKey('backspace')
        .typeText(Selector('#ListagridDocumentos .dx-texteditor-input'),('9598'))
        .wait(3000)
        .typeText(Selector('#ListagridDocumentos .dx-texteditor-input').nth(1),(numero))
        .wait(3000)
        .click('#ListagridDocumentos [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]')  
        .wait(5000)  
        //Ultimas validaciones
        .expect(Selector('#txtDocumento_Detalle_Cantidad_cursor_1').value).eql('2')
        .expect(Selector('#txtDocumento_Detalle_Cantidad_cursor_2').value).eql('3')

        .click(Selector('#BtnEliminarDocumento div').withText('Eliminar'))
        .click(Selector('.swal2-actions button').withText('Aceptar'))
        .wait(2000);
    await cerrarPestana(t);
    await cerrarSesion(t);

}

fixture `Prueba - Test Happgi`
    .page(testHappgiPosConfig.pagina);

test('Prueba CRUD Documentos testerp - Test Happgi', async t => {
    await ejecutarPruebaDocumentosTesterp(t, testHappgiPosConfig, ingresarAplicacion);
});

fixture `Prueba - MiHappgi`
    .page(miHappgiPosConfig.pagina);

test('Prueba CRUD Documentos testerp - MiHappgi', async t => {
    await ejecutarPruebaDocumentosTesterp(t, miHappgiPosConfig, ingresarAplicacionMiHappgi);
});
