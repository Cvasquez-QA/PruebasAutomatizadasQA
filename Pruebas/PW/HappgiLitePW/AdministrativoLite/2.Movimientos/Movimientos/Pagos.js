import {
    test,
    expect,
    abrirMovimiento,
    cerrarPestana,
    cerrarSesion,
    filtrarPor,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    seleccionarOpcion,
    escribir
} from '../../../../../../Funciones/HelpersHappgiPW.js';
import { miHappgiAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiLiteAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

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

async function ejecutarPrueba(page, config, ingresar) {
    await ingresar(page, config);
    await abrirMovimiento(page, 'PAGOS');
    await page.locator('#ListagridDocumentosPago .dx-icon.dx-icon-add').first().click();
    await page.waitForTimeout(4000);
    await page.locator('#TxtDocumentosPago_Transaccion .dx-lookup-field').first().click();
    await seleccionarOpcion(page, TX_RECIBO_CAJA);
    await page.locator('#TxtDocumentosPago_Tercero .dx-lookup-field').first().click();

    await filtrarPor(page, TERCERO_FILTRO);
    await page.waitForTimeout(1500);
    await seleccionarOpcion(page, TERCERO_TEXTO);

    await page
        .locator('#BtnGrabarDocumentosPago span')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    // El número del pago lo asigna el sistema al guardar: se espera a que aparezca
    const documento = page.locator('#TxtDocumentosPago_Documento .dx-texteditor-input');

    await expect(documento.first(), 'No se asignó número al pago').not.toHaveValue('', {
        timeout: 20000
    });

    const numeroPago = await documento.first().inputValue();

    await cerrarPestana(page);
    await abrirMovimiento(page, 'PAGOS');
    await page.locator('#filtros_DocumentoPago_NumeroDocumento .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#filtros_DocumentoPago_NumeroDocumento .dx-texteditor-input'), numeroPago, {
        reemplazar: false
    });

    await page.waitForTimeout(2000);

    await page
        .locator('#PnlConsultaDocumentosPago span')
        .filter({
            hasText: 'Consultar'
        })
        .first()
        .click();

    await page.waitForTimeout(3000);

    await page
        .locator('#ListagridDocumentosPago [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]')
        .first()
        .click();

    await page.locator('#gridCartera [class^="dx-button-mode-contained dx-link dx-link-download"]').first().click();

    await page.locator('#txtDocumento_Pago_Concepto_1 .dx-icon.dx-icon-search').first().click();
    await page.waitForTimeout(2000);

    await page
        .locator('#gridF4Conceptos td')
        .filter({
            hasText: CONCEPTO_PAGO
        })
        .first()
        .click();

    await page.keyboard.press('Enter');
    await page.locator('#txtDocumento_Pago_Naturaleza_1 .dx-icon.dx-icon-search').first().click();
    await page.waitForTimeout(2000);

    await page
        .locator('#gridF4Naturalezas td')
        .filter({
            hasText: NATURALEZA
        })
        .first()
        .click();

    await page.keyboard.press('Enter');

    await escribir(page.locator('#txtdocumento_detalle_pago_cursor_1'), DETALLE_CARTERA, {
        reemplazar: false
    });

    await page.locator('#txtdocumento_detalle_pago_Boton_1 .dx-icon.dx-icon-check').first().click();
    await page.waitForTimeout(1000);

    const stringValueDoc = page.locator('#txtdocumento_documento_pago_cursor_1');
    const numDocRef = await stringValueDoc.first().inputValue();
    const stringValuePrecio = page.locator('#txtdocumento_detalle_pago_Valor_cursor_1');
    const precio = await stringValuePrecio.first().inputValue();
    const strPrecio = precio.replace(/\./g, '').replace(',', '.');

    await page.waitForTimeout(3000);
    await page.locator('#txtDocPago_Banco_FormaPago_1 .dx-icon.dx-icon-search').first().click();
    await page.waitForTimeout(2000);

    await page
        .locator('#gridF4FormaPagos td')
        .filter({
            hasText: FORMA_PAGO
        })
        .first()
        .click();

    await page.keyboard.press('Enter');
    await page.locator('#txtDocPago_Banco_Banco_1 .dx-icon.dx-icon-search').first().click();
    await page.waitForTimeout(2000);

    await page
        .locator('#gridF4Bancos td')
        .filter({
            hasText: BANCO
        })
        .first()
        .click();

    await page.keyboard.press('Enter');

    await escribir(page.locator('#txtdocumento_DocRef_pago_DocRef_cursor_1'), DOC_REF, {
        reemplazar: false
    });

    await page.locator('#txtDocPago_Banco_Naturaleza_1 .dx-icon.dx-icon-search').first().click();
    await page.waitForTimeout(2000);

    await page
        .locator('#gridF4Naturalezas td')
        .filter({
            hasText: NATURALEZA
        })
        .first()
        .dblclick();

    await page.keyboard.press('Enter');
    await page.locator('#txtdocumento_banco_pago_Valor_cursor_1').first().dblclick();

    await escribir(page.locator('#txtdocumento_banco_pago_Valor_cursor_1'), VALOR_BANCO_PRUEBA, {
        reemplazar: false
    });

    await page.waitForTimeout(6000);
    await page.locator('#txtdocumento_banco_pago_Boton_1 .dx-icon.dx-icon-check').first().click();
    await page.waitForTimeout(3000);

    await escribir(page.locator('#TxtDocumentosPago_Observaciones .dx-texteditor-input'), OBSERVACION_PAGO, {
        reemplazar: false
    });

    await page
        .locator('#BtnGrabarDocumentosPago span')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);

    await page
        .locator('#BtnCerrarDocumentosPago span')
        .filter({
            hasText: 'Atras'
        })
        .first()
        .click();

    await page.waitForTimeout(3000);

    await page
        .locator('#ListagridDocumentosPago [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]')
        .first()
        .click();

    await page.waitForTimeout(5000);
    await page.locator('#txtdocumento_DocRef_pago_DocRef_cursor_1').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtdocumento_DocRef_pago_DocRef_cursor_1'), numDocRef, {
        reemplazar: false
    });

    await page.locator('#txtdocumento_banco_pago_Valor_cursor_1').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtdocumento_banco_pago_Valor_cursor_1'), strPrecio, {
        reemplazar: false
    });

    await page.keyboard.press('Enter');
    await page.locator('#txtdocumento_banco_pago_Boton_1 .dx-icon.dx-icon-check').first().click();

    await escribir(page.locator('#TxtDocumentosPago_Observaciones .dx-texteditor-input'), OBSERVACION_EDIT, {
        reemplazar: false
    });

    await page.waitForTimeout(4000);

    await page
        .locator('#BtnGrabarDocumentosPago span')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);

    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba Pagos - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteAdminConfig.pagina);
    });

    test('Prueba CRUD Pago - Recibo de Caja - Test HappgiLite', async ({ page }) => {
        await ejecutarPrueba(page, testHappgiLiteAdminConfig, ingresarAplicacion);
    });

    // fixture `Prueba Pagos - MiHappgi`
    //     .page(miHappgiAdminConfig.pagina);

    // test('Prueba CRUD Pago - Recibo de Caja - MiHappgi', async t => {
    //     await ejecutarPrueba(t, miHappgiAdminConfig, ingresarAplicacionMiHappgi);
    // });
});
