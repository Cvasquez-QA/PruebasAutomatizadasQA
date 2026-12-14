import { Selector } from 'testcafe';
import {
    abrirMenuHappgi,
    abrirMovimiento,
    cerrarPestana,
    cerrarSesion,
    filtrarPor,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    seleccionarOpcion,
} from '../../../../../Funciones/HelpersHappgi.js';
import { miHappgiAdminConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiLiteAdminConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

// La transacción 01H ya no existe en la empresa 8902: se usa la 01FE de pruebas
const FILTRO_TX = '01FE';
// En 8901 la 01FE se llama FACTURA DE VENTA ELECTRÓNICA (revisado en vivo el 14-dic-2026)
const TX_DOCUMENTO = '01FE - FACTURA DE VENTA ELECTRÓNICA';
const FILTRO_TERCERO = 'hgi';
const TERCERO = '811021438 - HGI S.A.S';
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
            // El número lo asigna el consecutivo de la transacción (se lee después de guardar)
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
            .typeText('#txtDocumento_Fecha_Vence .dx-texteditor-input', testHappgiLiteAdminConfig.fecha)
            .click(Selector('#BtnGuardarDocumento span').withText('Guardar'))
            .wait(3000);
        const numeroDocumento = await Selector('#txtDocumento .dx-texteditor-input').value;
        await t.expect(numeroDocumento).ok('No se asignó número al documento');
    
        await cerrarPestana(t);
        await abrirMenuHappgi(t, 'Facturación Electrónica', 'Facturador');
        await t
            .click('#Documentos_Electronicos_Transaccion .dx-lookup-field');
    
        await filtrarPor(t, FILTRO_TX);
        await t
            .wait(2000)
            ;
    await seleccionarOpcion(t, TX_DOCUMENTO);
    await t
            .click(Selector('#BtnConsultarDocumentosElectronicos span').withText('Cargar'))
            .wait(2000)
            .typeText('#ListagridDocumentosElectronicos .dx-texteditor-input', numeroDocumento)
            .wait(2000)
            .expect((Selector('#ListagridDocumentosElectronicos td').withText(numeroDocumento)).exists).ok('no existe el documento');
    
        await cerrarPestana(t);
        await abrirMovimiento(t, 'DOCUMENTOS');
        await t
            // El grid de documentos solo carga al pulsar Consultar (por defecto, documentos de hoy)
            .click(Selector('#ButtonConsultar span').withText('Consultar'))
            .wait(4000)
            .click(Selector('#ListagridDocumentos .dx-texteditor-input').nth(1))
            .typeText(Selector('#ListagridDocumentos .dx-texteditor-input').nth(1), numeroDocumento)
            .wait(3000)
            .click('#ListagridDocumentos [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]')
            .wait(2000)
            .typeText('#txtDocumento_Detalle_Producto_cursor_1', PRODUCTO)
            .pressKey('enter')
            .wait(3000)
            .click(Selector('#BtnGuardarDocumento div').withText('Guardar'));
    
        await cerrarPestana(t);
        await abrirMenuHappgi(t, 'Facturación Electrónica', 'Facturador');
        await t
            .click('#Documentos_Electronicos_Transaccion .dx-lookup-field');
    
        await filtrarPor(t, FILTRO_TX);
        await t
            .wait(2000)
            ;
    await seleccionarOpcion(t, TX_DOCUMENTO);
    await t
            .click(Selector('#BtnConsultarDocumentosElectronicos span').withText('Cargar'))
            .wait(2000)
            .typeText('#ListagridDocumentosElectronicos .dx-texteditor-input', numeroDocumento)
            .wait(2000)
            .click(Selector('#ListagridDocumentosElectronicos td').withText(numeroDocumento))
            .click(Selector('#BtnEnvioDian span').withText('ENVIAR'))
            .wait(5000)
            .click('#tabs_documento_Consulta')
            .click(Selector('#BtnCargarDocumentosElectronicos span').withText('Consultar'))
            .wait(5000)
            .expect((Selector('#ListagridDocumentosElectronicosEnviados td').withText(numeroDocumento)).exists).ok('No se encontró el documento enviado');
    
        await cerrarPestana(t);
        await cerrarSesion(t);
}

fixture `Prueba FacturaE - Test HappgiLite`
    .page(testHappgiLiteAdminConfig.pagina);

test('Prueba Factura E Admin Happgi - Test HappgiLite', async t => {
    await ejecutarPrueba(t, testHappgiLiteAdminConfig, ingresarAplicacion);
});

// fixture `Prueba FacturaE - MiHappgi`
//     .page(miHappgiAdminConfig.pagina);

// test('Prueba Factura E Admin Happgi - MiHappgi', async t => {
//     await ejecutarPrueba(t, miHappgiAdminConfig, ingresarAplicacionMiHappgi);
// });
