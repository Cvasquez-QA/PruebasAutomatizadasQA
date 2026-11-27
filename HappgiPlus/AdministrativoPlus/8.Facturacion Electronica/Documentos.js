import { Selector } from 'testcafe';
import {
    abrirMovimiento,
    cerrarPestana,
    cerrarSesion,
    filtrarPor,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    seleccionarOpcion,
} from '../../../Funciones/HelpersHappgi.js';
import { miHappgiAdminConfig } from '../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiAdminConfig } from '../../../ParametrosPruebas/ParametrosPruebas.js';

const FILTRO_TX = '01FE';
const TX_DOCUMENTO = '01FE - PRUEBA FACTURA DE VENTA ELECTRÓNICA QA';
const PRODUCTO = '01';
const CANTIDAD = '1';
const VALOR_UNITARIO = '1000';

async function ejecutarPrueba(t, config, ingresar) {
    await ingresar(t, config);
        await abrirMovimiento(t, 'DOCUMENTOS');
        await t
            .click('#ListagridDocumentos .dx-icon.dx-icon-add')
            .click('#Documento_Transaccion .dx-lookup-field')
            .wait(3000);
    
        await filtrarPor(t, FILTRO_TX);
        await t
            .wait(2000)
            ;
    await seleccionarOpcion(t, TX_DOCUMENTO);
    await t
            .click(Selector('#BtnGuardarDocumento span').withText('Guardar'))
            .wait(2000);
    
        const documento = await Selector('#txtDocumento .dx-texteditor-input');
        const numero = await documento.value;
        await t
            .typeText('#txtDocumento_Detalle_Producto_cursor_1', PRODUCTO)
            .pressKey('enter')
            .doubleClick('#txtDocumento_Detalle_Cantidad_cursor_1')
            .pressKey('ctrl+a')
            .pressKey('backspace')
            .typeText('#txtDocumento_Detalle_Cantidad_cursor_1', CANTIDAD)
            .pressKey('enter')
            .doubleClick('#txtDocumento_Detalle_ValorUnitario_cursor_1')
            .pressKey('ctrl+a')
            .pressKey('backspace')
            .typeText('#txtDocumento_Detalle_ValorUnitario_cursor_1', VALOR_UNITARIO)
            .click('#txtDocumento_Detalle_Boton_1 .dx-icon.dx-icon-check')
            .wait(3000);
    
        await cerrarPestana(t);
        await t
            .click(Selector('a').withText('Facturación Electrónica'))
            .click(Selector('a').withText('FACTURADOR'))
            .wait(1500)
            .switchToIframe(Selector('iframe').withAttribute('id', /^iframe_tab_/))
            .wait(1500)
            .click('#Documentos_Electronicos_Transaccion .dx-lookup-field');
    
        await filtrarPor(t, FILTRO_TX);
        await t
            .wait(2000)
            ;
    await seleccionarOpcion(t, TX_DOCUMENTO);
    await t
            .click(Selector('#BtnConsultarDocumentosElectronicos span').withText('Cargar'))
            .wait(3000)
            .click(Selector('.dx-texteditor-input').nth(1))
            .typeText(Selector('.dx-texteditor-input').nth(1), numero)
            .wait(1500)
            .click(Selector('.dx-checkbox-container .dx-checkbox-icon'))
            .click(Selector('#BtnEnvioDian span').withText('ENVIAR'))
            .wait(13000)
            .click(Selector('.dx-texteditor-input').nth(7))
            .typeText(Selector('.dx-texteditor-input').nth(7), numero)
            .expect(Selector('.dx-button-mode-contained.icon-file-pdf').exists).ok('No se envio el documento')
            .expect(Selector('td').withText('Validado DIAN').exists).ok('No quedó validado DIAN');
    
        await cerrarPestana(t);
        await cerrarSesion(t);
}

fixture `Prueba Documentos - Test Happgi`
    .page(testHappgiAdminConfig.pagina);

test('Prueba Documentos testhappgi admin - Test Happgi', async t => {
    await ejecutarPrueba(t, testHappgiAdminConfig, ingresarAplicacion);
});

// fixture `Prueba Documentos - MiHappgi`
//     .page(miHappgiAdminConfig.pagina);

// test('Prueba Documentos testhappgi admin - MiHappgi', async t => {
//     await ejecutarPrueba(t, miHappgiAdminConfig, ingresarAplicacionMiHappgi);
// });
