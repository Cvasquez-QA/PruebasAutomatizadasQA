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
import { testHappgiAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

const TX_RECIBO_CAJA = 'RECIBO DE CAJA';
const TERCERO_FILTRO = 'hgi';
const TERCERO_TEXTO = '811021438';
const CONCEPTO_PAGO = '01';
const NATURALEZA = '1';
const DETALLE_CARTERA = 'Prueba1Cartera';
const FORMA_PAGO = '1';
const BANCO = '07';
const DOC_REF = '123123123';
const VALOR_BANCO_PRUEBA = '9999999999';
const OBSERVACION_PAGO = 'MiPruebaPago1';
const OBSERVACION_EDIT = '.0';

async function ejecutarPrueba(t, config, ingresar) {
    await ingresar(t, config);
        await abrirMovimiento(t, 'PAGOS');
        await t
            .click('#ListagridDocumentosPago .dx-icon.dx-icon-add')
            .wait(4000)
            .click('#TxtDocumentosPago_Transaccion .dx-lookup-field')
            ;
    await seleccionarOpcion(t, TX_RECIBO_CAJA);
    await t
            .click('#TxtDocumentosPago_Tercero .dx-lookup-field');
    
        await filtrarPor(t, TERCERO_FILTRO);
        await t
            .wait(1500)
            ;
    await seleccionarOpcion(t, TERCERO_TEXTO);
    await t
            .click(Selector('#BtnGrabarDocumentosPago span').withText('Guardar'));
    
        // El número del pago lo asigna el sistema al guardar: se espera a que aparezca
        const documento = Selector('#TxtDocumentosPago_Documento .dx-texteditor-input');
        await t.expect(documento.value).notEql('', 'No se asignó número al pago', { timeout: 20000 });
        const numeroPago = await documento.value;
    
        await cerrarPestana(t);
        await abrirMovimiento(t, 'PAGOS');
        await t
            .click('#filtros_DocumentoPago_NumeroDocumento .dx-texteditor-input')
            .pressKey('ctrl+a')
            .pressKey('backspace')
            .typeText('#filtros_DocumentoPago_NumeroDocumento .dx-texteditor-input', numeroPago)
            .wait(2000)
            .click(Selector('#PnlConsultaDocumentosPago span').withText('Consultar'))
            .wait(3000)
            .click('#ListagridDocumentosPago [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]')
            .click('#gridCartera [class^="dx-button-mode-contained dx-link dx-link-download"]')
            .click('#txtDocumento_Pago_Concepto_1 .dx-icon.dx-icon-search')
            .wait(2000)
            .click(Selector('#gridF4Conceptos td').withText(CONCEPTO_PAGO))
            .pressKey('enter')
            .click('#txtDocumento_Pago_Naturaleza_1 .dx-icon.dx-icon-search')
            .wait(2000)
            .click(Selector('#gridF4Naturalezas td').withText(NATURALEZA))
            .pressKey('enter')
            .typeText('#txtdocumento_detalle_pago_cursor_1', DETALLE_CARTERA)
            .click('#txtdocumento_detalle_pago_Boton_1 .dx-icon.dx-icon-check')
            .wait(1000);
    
        const stringValueDoc = Selector('#txtdocumento_documento_pago_cursor_1');
        const numDocRef = await stringValueDoc.value;
        const stringValuePrecio = Selector('#txtdocumento_detalle_pago_Valor_cursor_1');
        const precio = await stringValuePrecio.value;
        const strPrecio = precio.replace(/\./g, '').replace(',', '.');
    
        await t
            .wait(3000)
            .click('#txtDocPago_Banco_FormaPago_1 .dx-icon.dx-icon-search')
            .wait(2000)
            .click(Selector('#gridF4FormaPagos td').withText(FORMA_PAGO))
            .pressKey('enter')
            .click('#txtDocPago_Banco_Banco_1 .dx-icon.dx-icon-search')
            .wait(2000)
            .click(Selector('#gridF4Bancos td').withText(BANCO))
            .pressKey('enter')
            .typeText('#txtdocumento_DocRef_pago_DocRef_cursor_1', DOC_REF)
            .click('#txtDocPago_Banco_Naturaleza_1 .dx-icon.dx-icon-search')
            .wait(2000)
            .doubleClick(Selector('#gridF4Naturalezas td').withText(NATURALEZA))
            .pressKey('enter')
            .doubleClick('#txtdocumento_banco_pago_Valor_cursor_1')
            .typeText('#txtdocumento_banco_pago_Valor_cursor_1', VALOR_BANCO_PRUEBA)
            .wait(6000)
            .click('#txtdocumento_banco_pago_Boton_1 .dx-icon.dx-icon-check')
            .wait(3000)
            .typeText('#TxtDocumentosPago_Observaciones .dx-texteditor-input', OBSERVACION_PAGO)
            .click(Selector('#BtnGrabarDocumentosPago span').withText('Guardar'))
            .wait(2000)
            .click(Selector('#BtnCerrarDocumentosPago span').withText('Atras'))
            .wait(3000)
            .click('#ListagridDocumentosPago [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]')
            .wait(5000)
            .click('#txtdocumento_DocRef_pago_DocRef_cursor_1')
            .pressKey('ctrl+a')
            .pressKey('backspace')
            .typeText('#txtdocumento_DocRef_pago_DocRef_cursor_1', numDocRef)
            .click('#txtdocumento_banco_pago_Valor_cursor_1')
            .pressKey('ctrl+a')
            .pressKey('backspace')
            .typeText('#txtdocumento_banco_pago_Valor_cursor_1', strPrecio)
            .pressKey('enter')
            .click('#txtdocumento_banco_pago_Boton_1 .dx-icon.dx-icon-check')
            .typeText('#TxtDocumentosPago_Observaciones .dx-texteditor-input', OBSERVACION_EDIT)
            .wait(4000)
            .click(Selector('#BtnGrabarDocumentosPago span').withText('Guardar'))
            .wait(2000);
    
        await cerrarPestana(t);
        await cerrarSesion(t);
}

fixture `Prueba Pagos - Test Happgi`
    .page(testHappgiAdminConfig.pagina);

test('Prueba CRUD Pago - Recibo de Caja - Test Happgi', async t => {
    await ejecutarPrueba(t, testHappgiAdminConfig, ingresarAplicacion);
});

// fixture `Prueba Pagos - MiHappgi`
//     .page(miHappgiAdminConfig.pagina);

// test('Prueba CRUD Pago - Recibo de Caja - MiHappgi', async t => {
//     await ejecutarPrueba(t, miHappgiAdminConfig, ingresarAplicacionMiHappgi);
// });
