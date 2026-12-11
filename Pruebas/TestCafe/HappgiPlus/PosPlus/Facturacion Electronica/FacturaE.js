import { Selector } from 'testcafe';
import { cerrarPestana, cerrarSesion, ingresarAplicacion, ingresarAplicacionMiHappgi } from '../../../../../Funciones/HelpersHappgi.js';
import { testHappgiPosConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

async function ejecutarPruebaFacturaEPosErp(t, config, ingresar) {
    //Se ingresa al aplicativo
    await ingresar(t, config)
    //Se crea el documento sin detalle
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
        .typeText(Selector('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input'), '01')
        .wait(2000)
        .click(Selector('div').withText('01H - FACTURA DE VENTA ELECTRÓNICA').nth(9))

        .click('#txtDocumento')
        .typeText('#txtDocumento', config.docFacturaE)

        .click(Selector('#Documento_Tercero .dx-lookup-field'))
        .typeText(Selector('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input'),  'hgi')
        .wait(2000)
        .click(Selector('[data-bind="dxControlsDescendantBindings: true"] div').withText('811021438 - HGI S.A.S - HGI S.A.S').nth(8))

        .click('#txtDocumento_Fecha_Vence .dx-texteditor-input')
        .pressKey('ctrl+a')
        .pressKey('backspace')
        .typeText('#txtDocumento_Fecha_Vence .dx-texteditor-input',config.fecha)
        
        .click(Selector('#BtnGuardarDocumento span').withText('Guardar'))
        .wait(3000)

    //    .click('#BtnDian .dx-icon.dx-icon-spindown')
    //    .click(Selector('.dx-item.dx-list-item div').withText('Enviar'))
    //    .click(Selector('button').withText('Aceptar'))
    
        .click(Selector('#TabsMenu .dx-icon.dx-icon-close'))
        .wait(3000)

    //Se ingresa a FacturaE para validar que si esté
        .click(Selector('a').withText('Facturación Electrónica'))
        .click(Selector('span').withText('FACTURA E'))
        .click('#Documentos_Electronicos_Transaccion .dx-lookup-field')
        .typeText(Selector('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input'), '01')
        .wait(2000)
        .click(Selector('[data-bind="dxControlsDescendantBindings: true"] div').withText('01H - FACTURA DE VENTA ELECTRÓNICA').nth(8))
        .click(Selector('#DocumentosElectronicosConsultaController span').withText('Cargar'))
        .wait(2000)
        .typeText('#ListagridDocumentosElectronicos .dx-texteditor-input', config.docFacturaE)
        .wait(2000)
        .expect((Selector('#ListagridDocumentosElectronicos td').withText(config.docFacturaE)).exists).ok('no existe el documento');
        await cerrarPestana(t);
    //Se edita el documento agregandole el detalle

        await t
        .click(Selector('a').withText('Movimiento'))
        .click(Selector('span').withText('DOCUMENTOS'))
        .click(Selector('#ListagridDocumentos .dx-texteditor-input').nth(1))
        .typeText(Selector('#ListagridDocumentos .dx-texteditor-input').nth(1), config.docFacturaE)
        .wait(3000)
        .click('#ListagridDocumentos [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]')
        .wait(2000)
        .typeText('#txtDocumento_Detalle_Producto_cursor_1', '02')
        .pressKey('enter')
        .wait(3000)
        .click(Selector('#BtnGuardarDocumento div').withText('Guardar'))
        .click('#TabsMenu .dx-icon.dx-icon-close')
     
    //Se vuelve a enviar desde factura E

        .click(Selector('a').withText('Facturación Electrónica'))
        .click(Selector('span').withText('FACTURA E'))
        .click('#Documentos_Electronicos_Transaccion .dx-lookup-field')
        .typeText(Selector('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input'), '01')
        .wait(2000)
        .click(Selector('[data-bind="dxControlsDescendantBindings: true"] div').withText('01H - FACTURA DE VENTA ELECTRÓNICA').nth(8))
        .click(Selector('#DocumentosElectronicosConsultaController span').withText('Cargar'))
        .wait(2000)
        .typeText('#ListagridDocumentosElectronicos .dx-texteditor-input', config.docFacturaE)
        .wait(2000)
        .click(Selector('#ListagridDocumentosElectronicos td').withText(config.docFacturaE))
        .click(Selector('#BtnEnvioDian span').withText('ENVIAR'))
    //Se valida que se haya enviado correctamente
        .wait(5000)
        .click('#tabs_documento_Consulta')
        .click(Selector('#tabs_documento_electronico_content_Consulta span').withText('Consultar'))
        .wait(5000)
        //.typeText('#ListagridDocumentosElectronicosEnviados .dx-texteditor-input', config.docFacturaE)
        .wait(2000)
        .expect((Selector('#ListagridDocumentosElectronicosEnviados td').withText(config.docFacturaE)).exists).ok('No se encontró el documento enviado');
    await cerrarPestana(t);
    await cerrarSesion(t);

}

fixture `Prueba - Test Happgi`
    .page(testHappgiPosConfig.pagina);

test('Prueba Factura E POS ERP - Test Happgi', async t => {
    await ejecutarPruebaFacturaEPosErp(t, testHappgiPosConfig, ingresarAplicacion);
});

fixture `Prueba - MiHappgi`
    .page(miHappgiPosConfig.pagina);

test('Prueba Factura E POS ERP - MiHappgi', async t => {
    await ejecutarPruebaFacturaEPosErp(t, miHappgiPosConfig, ingresarAplicacionMiHappgi);
});
