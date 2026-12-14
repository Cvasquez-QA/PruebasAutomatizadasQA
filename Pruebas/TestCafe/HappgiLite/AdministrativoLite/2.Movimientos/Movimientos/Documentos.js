import { Selector } from 'testcafe';
import {
    abrirMovimiento,
    cerrarPestana,
    cerrarSesion,
    filtrarPor,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    seleccionarOpcion,
} from '../../../../../../Funciones/HelpersHappgi.js';
import { miHappgiAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiLiteAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// 8901 no tiene la transacción 25 VALIDACION CAMPOS de 8902: se usa la 01 (revisado en vivo el 14-dic-2026)
const TX_DOCUMENTO = '01';
const TX_DOCUMENTO_TEXTO = '01 - FACTURA DE VENTA ELECTRÓNICA';
const DESCUENTO = '10';
const PRODUCTO_1 = '01';
const CANTIDAD_1 = '1';
const VALOR_UNITARIO_1 = '1000';
const PRODUCTO_2 = '02';
const CANTIDAD_2 = '2';
const VALOR_UNITARIO_2 = '2000';
const PRODUCTO_3 = '03';
const CANTIDAD_3 = '3';
const VALOR_UNITARIO_3 = '3000';
const PRODUCTO_4 = '04';
const CANTIDAD_4 = '4';
const VALOR_UNITARIO_4 = '4000';
const CANTIDAD_EDIT_1 = '2';
const CANTIDAD_EDIT_2 = '3';
const PREFIJO_DOCUMENTO = 'SETP - ';
// La transacción 0101Doc no existe: se usa la 01FE (en 8901 se llama FACTURA DE VENTA ELECTRÓNICA)
const TX_DOCUMENTO_ENVIO = '01FE';
const TX_DOCUMENTO_ENVIO_TEXTO = '01FE - FACTURA DE VENTA ELECTRÓNICA';
const TERCERO_FILTRO = 'hgi';
const TERCERO_TEXTO = '811021438 - HGI S.A.S';
// 8901 no tiene el producto 010203 de 8902; 01 = PRUEBA (sin IVA)
const PRODUCTO = '01';
const CANTIDAD = '1';
const VALOR_UNITARIO = '1000';

async function ejecutarPruebaDocumentos(t, config, ingresar) {
    await ingresar(t, config);
        await abrirMovimiento(t, 'DOCUMENTOS');
        await t
            .click('#ListagridDocumentos .dx-icon.dx-icon-add')
            .click('#Documento_Transaccion .dx-lookup-field')
            .wait(3000);
    
        await filtrarPor(t, TX_DOCUMENTO);
        await t
            .wait(2000)
            ;
    await seleccionarOpcion(t, TX_DOCUMENTO_TEXTO);
    await t
            .click(Selector('#BtnGuardarDocumento span').withText('Guardar'))
            // En Happgi Lite el campo Dependencia está oculto: el documento se guarda sin pedirla
            .wait(2000)
            .click('#txtDocumento_Fecha_Vence .dx-texteditor-input')
            .pressKey('ctrl+a')
            .pressKey('backspace');
    
        const today = new Date();
        const formattedDate = today.toISOString().split('T')[0];
        await t
            .typeText('#txtDocumento_Fecha_Vence .dx-texteditor-input', formattedDate)
            .typeText('#txtDocumento_Descuento .dx-texteditor-input', DESCUENTO)
            .click(Selector('#BtnGuardarDocumento span').withText('Guardar'))
            .wait(2000);
    
        const documento = Selector('#txtDocumento .dx-texteditor-input');
        const numero = await documento.value;
        await t
            .typeText('#txtDocumento_Detalle_Producto_cursor_1', PRODUCTO_1)
            .pressKey('enter')
            .pressKey('enter')
            .typeText('#txtDocumento_Detalle_Cantidad_cursor_1', CANTIDAD_1)
            .pressKey('enter')
            .click('#txtDocumento_Detalle_ValorUnitario_cursor_1')
            .pressKey('ctrl+a')
            .pressKey('backspace')
            .typeText('#txtDocumento_Detalle_ValorUnitario_cursor_1', VALOR_UNITARIO_1)
            .click('#txtDocumento_Detalle_Boton_1 .dx-icon.dx-icon-check')
            .wait(3000)
            .expect(Selector('#txtDocumento_Detalle_Boton_1 .dx-icon.dx-icon-check').visible).notOk('Sigue en la primera línea')
            .typeText('#txtDocumento_Detalle_Producto_cursor_2', PRODUCTO_2)
            .pressKey('enter')
            .pressKey('enter')
            .typeText('#txtDocumento_Detalle_Cantidad_cursor_2', CANTIDAD_2)
            .pressKey('enter')
            .click('#txtDocumento_Detalle_ValorUnitario_cursor_2')
            .pressKey('ctrl+a')
            .pressKey('backspace')
            .typeText('#txtDocumento_Detalle_ValorUnitario_cursor_2', VALOR_UNITARIO_2)
            .click('#txtDocumento_Detalle_Boton_2 .dx-icon.dx-icon-check')
            .wait(3000)
            .expect(Selector('#txtDocumento_Detalle_Boton_2 .dx-icon.dx-icon-check').visible).notOk('Sigue en la segunda línea')
            .typeText('#txtDocumento_Detalle_Producto_cursor_3', PRODUCTO_3)
            .pressKey('enter')
            .pressKey('enter')
            .typeText('#txtDocumento_Detalle_Cantidad_cursor_3', CANTIDAD_3)
            .pressKey('enter')
            .click('#txtDocumento_Detalle_ValorUnitario_cursor_3')
            .pressKey('ctrl+a')
            .pressKey('backspace')
            .typeText('#txtDocumento_Detalle_ValorUnitario_cursor_3', VALOR_UNITARIO_3)
            .click('#txtDocumento_Detalle_Boton_3 .dx-icon.dx-icon-check')
            .wait(3000)
            .expect(Selector('#txtDocumento_Detalle_Boton_3 .dx-icon.dx-icon-check').visible).notOk('Sigue en la tercera línea')
            .typeText('#txtDocumento_Detalle_Producto_cursor_4', PRODUCTO_4)
            .pressKey('enter')
            .pressKey('enter')
            .typeText('#txtDocumento_Detalle_Cantidad_cursor_4', CANTIDAD_4)
            .pressKey('enter')
            .click('#txtDocumento_Detalle_ValorUnitario_cursor_4')
            .pressKey('ctrl+a')
            .pressKey('backspace')
            .typeText('#txtDocumento_Detalle_ValorUnitario_cursor_4', VALOR_UNITARIO_4)
            .click('#txtDocumento_Detalle_Boton_4 .dx-icon.dx-icon-check')
            .wait(1500)
            .click(Selector('#BtnGuardarDocumento span').withText('Guardar'));
    
        await cerrarPestana(t);
        await t.wait(3000);
        await abrirMovimiento(t, 'DOCUMENTOS');
        await t
            // El grid de documentos solo carga al pulsar Consultar (por defecto, documentos de hoy)
            .click(Selector('#ButtonConsultar span').withText('Consultar'))
            .wait(4000)
            .click(Selector('#ListagridDocumentos .dx-texteditor-input').nth(1))
            .pressKey('ctrl+a')
            .pressKey('backspace')
            .typeText(Selector('#ListagridDocumentos .dx-texteditor-input').nth(1), (PREFIJO_DOCUMENTO + numero))
            .wait(6000)
            .expect((Selector('td').withText(PREFIJO_DOCUMENTO + numero)).exists).ok('no se encuentra el documento')
            .wait(3000)
            .click('#ListagridDocumentos [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]')
            .wait(4000);
    
        const button = Selector('#BtnImprimirDocumento');
        const ariaDisabledValue = await button.getAttribute('aria-disabled');
        if (Selector('#frmDocumento label').withText('No recibido')) {
            await t.expect(ariaDisabledValue).eql('true', 'El botón imprimir está  habilitado sin el documento haber sido enviado a la DIAN');
        }
    
        await t
            .wait(3000)
            .click('#txtDocumento_Detalle_Cantidad_cursor_1')
            .pressKey('ctrl+a')
            .pressKey('backspace')
            .typeText('#txtDocumento_Detalle_Cantidad_cursor_1', CANTIDAD_EDIT_1)
            .pressKey('enter')
            .click('#txtDocumento_Detalle_Boton_1 .dx-icon.dx-icon-check')
            .wait(4000)
            .click('#txtDocumento_Detalle_Cantidad_cursor_2')
            .pressKey('ctrl+a')
            .pressKey('backspace')
            .typeText('#txtDocumento_Detalle_Cantidad_cursor_2', CANTIDAD_EDIT_2)
            .pressKey('enter')
            .click('#txtDocumento_Detalle_Boton_2 .dx-icon.dx-icon-check')
            .wait(4000)
            .click(Selector('#BtnGuardarDocumento div').withText('Guardar'));
    
        await cerrarPestana(t);
        await t.wait(3000);
        await abrirMovimiento(t, 'DOCUMENTOS');
        await t
            // El grid de documentos solo carga al pulsar Consultar (por defecto, documentos de hoy)
            .click(Selector('#ButtonConsultar span').withText('Consultar'))
            .wait(4000)
            .click(Selector('#ListagridDocumentos .dx-texteditor-input').nth(1))
            .pressKey('ctrl+a')
            .pressKey('backspace')
            .typeText(Selector('#ListagridDocumentos .dx-texteditor-input').nth(1), (PREFIJO_DOCUMENTO + numero))
            .wait(3000)
            .click('#ListagridDocumentos [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]')
            .wait(5000)
            .expect(Selector('#txtDocumento_Detalle_Cantidad_cursor_1').value).eql(CANTIDAD_EDIT_1)
            .expect(Selector('#txtDocumento_Detalle_Cantidad_cursor_2').value).eql(CANTIDAD_EDIT_2)
            .click(Selector('#BtnEliminarDocumento div').withText('Eliminar'))
            .click(Selector('.swal2-actions button').withText('Aceptar'))
            .wait(2000);
    
        await cerrarPestana(t);
        await cerrarSesion(t);
}

async function ejecutarPruebaENVIODocumentos(t, config, ingresar) {
    await ingresar(t, config);
        await abrirMovimiento(t, 'DOCUMENTOS');
        await t
            .wait(4000)
            .click('#ListagridDocumentos .dx-icon.dx-icon-add')
            .click('#Documento_Transaccion .dx-lookup-field');
    
        await filtrarPor(t, TX_DOCUMENTO_ENVIO);
        await t
            .wait(1500)
            ;
    await seleccionarOpcion(t, TX_DOCUMENTO_ENVIO_TEXTO);
    await t
            .click(Selector('#Documento_Tercero .dx-lookup-field'));
    
        await filtrarPor(t, TERCERO_FILTRO);
            await seleccionarOpcion(t, TERCERO_TEXTO);
    await t
            .click(Selector('#BtnGuardarDocumento span').withText('Guardar'))
            // En Happgi Lite el campo Dependencia está oculto: el documento se guarda sin pedirla
            .wait(2000)
            .wait(3000);
    
        const documento = Selector('#txtDocumento .dx-texteditor-input');
        const numero = await documento.value;
        await t
            .typeText('#txtDocumento_Detalle_Producto_cursor_1', PRODUCTO)
            .pressKey('enter')
            .pressKey('enter')
            .typeText('#txtDocumento_Detalle_Cantidad_cursor_1', CANTIDAD)
            .pressKey('enter')
            .typeText('#txtDocumento_Detalle_ValorUnitario_cursor_1', VALOR_UNITARIO)
            .pressKey('enter')
            .pressKey('enter')
            .click(Selector('#BtnGuardarDocumento div').withText('Guardar'))
            .click('#BtnDian .dx-icon.dx-icon-spindown')
            .click(Selector('[title="Enviar"] div').withText('Enviar'))
            .wait(5000);
    
        const texto = Selector('.swal2-popup.swal2-modal.swal2-show');
        if (await texto.exists) {
            const textoMensaje = await Selector('#swal2-content').innerText;
            await t
                .expect(textoMensaje.exists).notOk('No se pudo enviar el documento por el error: ' + textoMensaje);
        }
    
        await t.wait(1500);
        await cerrarPestana(t);
        await abrirMovimiento(t, 'DOCUMENTOS');
        await t
            .click('#ListagridDocumentos .dx-context-menu-container-border')
            .click(Selector('[data-bind="dxControlsDescendantBindings: true"] span').withText('Igual'))
            .doubleClick(Selector('#ListagridDocumentos .dx-texteditor-input').nth(1))
            .pressKey('ctrl+a')
            .pressKey('backspace')
            .typeText(Selector('#ListagridDocumentos .dx-texteditor-input').nth(1), (PREFIJO_DOCUMENTO + numero))
            .click(Selector('#PnlConsultaDocumentos span').withText('Consultar'))
            .wait(6000)
            .expect((Selector('td').withText(PREFIJO_DOCUMENTO + numero)).exists).ok('no se encuentra el documento')
            .wait(3000)
            .click('#ListagridDocumentos [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]')
            .wait(3000)
            .click('#BtnDian .dx-icon.dx-icon-spindown')
            .expect(Selector('[title="XML"] div').withText('XML').visible).ok('No se envió a la DIAN');
    
        await cerrarPestana(t);
        await cerrarSesion(t);
}

fixture `Prueba Documentos - Test HappgiLite`
    .page(testHappgiLiteAdminConfig.pagina);

test('Prueba Documentos testhappgi admin - Test HappgiLite', async t => {
    await ejecutarPruebaDocumentos(t, testHappgiLiteAdminConfig, ingresarAplicacion);
});

test('Prueba ENVIO Documentos testHappgi - Test HappgiLite', async t => {
    await ejecutarPruebaENVIODocumentos(t, testHappgiLiteAdminConfig, ingresarAplicacion);
});

// fixture `Prueba Documentos - MiHappgi`
//     .page(miHappgiAdminConfig.pagina);

// test('Prueba Documentos testhappgi admin - MiHappgi', async t => {
//     await ejecutarPruebaDocumentos(t, miHappgiAdminConfig, ingresarAplicacionMiHappgi);
// });

// test('Prueba ENVIO Documentos testHappgi - MiHappgi', async t => {
//     await ejecutarPruebaENVIODocumentos(t, miHappgiAdminConfig, ingresarAplicacionMiHappgi);
// });
