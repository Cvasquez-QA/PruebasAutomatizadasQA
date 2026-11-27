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

const FILTRO_TX = '01';
const TX_DOCUMENTO = '01H - FACTURA DE VENTA ELECTRÓNICA';
const FILTRO_TERCERO = 'hgi';
const TERCERO = '811021438 - HGI S.A.S - HGI S.A.S';
const PRODUCTO = '02';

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
            .click('#txtDocumento')
            .typeText('#txtDocumento', testHappgiAdminConfig.docFacturaE)
            .click(Selector('#Documento_Tercero .dx-lookup-field'));
    
        await filtrarPor(t, FILTRO_TERCERO);
        await t
            .wait(2000)
            ;
    await seleccionarOpcion(t, TERCERO);
    await t
            .click('#txtDocumento_Fecha_Vence .dx-texteditor-input')
            .pressKey('ctrl+a')
            .pressKey('backspace')
            .typeText('#txtDocumento_Fecha_Vence .dx-texteditor-input', testHappgiAdminConfig.fecha)
            .click(Selector('#BtnGuardarDocumento span').withText('Guardar'))
            .wait(3000);
    
        await cerrarPestana(t);
        await t
            .click(Selector('a').withText('Facturación Electrónica'))
            .click(Selector('span').withText('FACTURA E'))
            .click('#Documentos_Electronicos_Transaccion .dx-lookup-field');
    
        await filtrarPor(t, FILTRO_TX);
        await t
            .wait(2000)
            ;
    await seleccionarOpcion(t, TX_DOCUMENTO);
    await t
            .click(Selector('#DocumentosElectronicosConsultaController span').withText('Cargar'))
            .wait(2000)
            .typeText('#ListagridDocumentosElectronicos .dx-texteditor-input', testHappgiAdminConfig.docFacturaE)
            .wait(2000)
            .expect((Selector('#ListagridDocumentosElectronicos td').withText(testHappgiAdminConfig.docFacturaE)).exists).ok('no existe el documento');
    
        await cerrarPestana(t);
        await abrirMovimiento(t, 'DOCUMENTOS');
        await t
            .click(Selector('#ListagridDocumentos .dx-texteditor-input').nth(1))
            .typeText(Selector('#ListagridDocumentos .dx-texteditor-input').nth(1), testHappgiAdminConfig.docFacturaE)
            .wait(3000)
            .click('#ListagridDocumentos [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]')
            .wait(2000)
            .typeText('#txtDocumento_Detalle_Producto_cursor_1', PRODUCTO)
            .pressKey('enter')
            .wait(3000)
            .click(Selector('#BtnGuardarDocumento div').withText('Guardar'));
    
        await cerrarPestana(t);
        await t
            .click(Selector('a').withText('Facturación Electrónica'))
            .click(Selector('span').withText('FACTURA E'))
            .click('#Documentos_Electronicos_Transaccion .dx-lookup-field');
    
        await filtrarPor(t, FILTRO_TX);
        await t
            .wait(2000)
            ;
    await seleccionarOpcion(t, TX_DOCUMENTO);
    await t
            .click(Selector('#DocumentosElectronicosConsultaController span').withText('Cargar'))
            .wait(2000)
            .typeText('#ListagridDocumentosElectronicos .dx-texteditor-input', testHappgiAdminConfig.docFacturaE)
            .wait(2000)
            .click(Selector('#ListagridDocumentosElectronicos td').withText(testHappgiAdminConfig.docFacturaE))
            .click(Selector('#BtnEnvioDian span').withText('ENVIAR'))
            .wait(5000)
            .click('#tabs_documento_Consulta')
            .click(Selector('#tabs_documento_electronico_content_Consulta span').withText('Consultar'))
            .wait(5000)
            .expect((Selector('#ListagridDocumentosElectronicosEnviados td').withText(testHappgiAdminConfig.docFacturaE)).exists).ok('No se encontró el documento enviado');
    
        await cerrarPestana(t);
        await cerrarSesion(t);
}

fixture `Prueba FacturaE - Test Happgi`
    .page(testHappgiAdminConfig.pagina);

test('Prueba Factura E Admin Happgi - Test Happgi', async t => {
    await ejecutarPrueba(t, testHappgiAdminConfig, ingresarAplicacion);
});

// fixture `Prueba FacturaE - MiHappgi`
//     .page(miHappgiAdminConfig.pagina);

// test('Prueba Factura E Admin Happgi - MiHappgi', async t => {
//     await ejecutarPrueba(t, miHappgiAdminConfig, ingresarAplicacionMiHappgi);
// });
