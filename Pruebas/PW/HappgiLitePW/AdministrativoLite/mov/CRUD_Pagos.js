import {
    test,
    expect,
    abrirMovimiento,
    cerrarSesion,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    seleccionarOpcion,
    cerrarPestana,
    escribir
} from '../../../../../Funciones/HelpersHappgiPW.js';
import { miHappgiAdminConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiLiteAdminConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

const TX_RECIBO_CAJA = '06 - RECIBO DE CAJA';
const TX_EGRESO = '07 - EGRESO';
const TERCERO_TEXTO = '222222222222 - CONSUMIDOR';
const CONCEPTO_PAGO = '01';
const NATURALEZA = '1';
const NATURALEZA_ALTERNA = '2';
const DETALLE_CARTERA = 'Prueba1Cartera';
const FORMA_PAGO = '1';
const BANCO = '07';
const DOC_REF = '123123123';
const VALOR_BANCO_PRUEBA = '9999999999';
const OBSERVACION_PAGO = 'MiPruebaPago1';
const OBSERVACION_PAGOS = 'MiPruebaPagoss';
const OBSERVACION_EDIT = '.0';
const OBSERVACION_ACTUALIZADA = '.Actualizado';
const FILTRO_TX_EGRESO = 'EGRESO';

async function ejecutarPruebaReciboDeCaja(page, config, ingresar) {
    await ingresar(page, config);
    await abrirMovimiento(page, 'PAGOS');
    await page.locator('#ListagridDocumentosPago .dx-icon.dx-icon-add').first().click();
    await page.waitForTimeout(4000);
    await page.locator('#TxtDocumentosPago_Transaccion .dx-lookup-field').first().click();
    await seleccionarOpcion(page, TX_RECIBO_CAJA);
    await page.locator('#TxtDocumentosPago_Tercero .dx-lookup-field').first().click();

    await escribir(
        page
            .locator('.dx-overlay-content .dx-texteditor-input')
            .filter({
                visible: true
            })
            .nth(0),
        '222222222222',
        {
            reemplazar: false
        }
    );

    await page.waitForTimeout(2000);
    await seleccionarOpcion(page, TERCERO_TEXTO);
    await page.locator('#BtnGrabarDocumentosPago').first().click();

    // El número del pago lo asigna el sistema al guardar: se espera a que aparezca
    const documento = page.locator('#TxtDocumentosPago_Documento .dx-texteditor-input');

    await expect(documento.first(), 'No se asignó número al pago').not.toHaveValue('', {
        timeout: 20000
    });

    const numeroPago = await documento.first().inputValue();
    //Se descarga el pago de cartera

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
    var stringValue = page.locator('#txtdocumento_documento_pago_cursor_1');
    var numDocRef = await stringValue.first().inputValue();
    var stringValue = page.locator('#txtdocumento_detalle_pago_Valor_cursor_1');
    var precio = await stringValue.first().inputValue();
    var strPrecio = precio.replace(/\./g, '').replace(',', '.');

    //Se ingresa la info del Documentos del Pago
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

    await page.locator('#BtnGrabarDocumentosPago').first().click();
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
    await page.locator('#BtnGrabarDocumentosPago').first().click();
    await page.waitForTimeout(2000);
    await cerrarPestana(page);
    await cerrarSesion(page);
}

async function ejecutarPruebaReciboDeCajaConVariosPagos(page, config, ingresar) {
    await ingresar(page, config);
    await abrirMovimiento(page, 'PAGOS');
    await page.locator('#ListagridDocumentosPago .dx-icon.dx-icon-add').first().click();
    await page.waitForTimeout(2000);
    await page.locator('#TxtDocumentosPago_Transaccion .dx-lookup-field').first().click();
    await seleccionarOpcion(page, TX_RECIBO_CAJA);
    await page.locator('#TxtDocumentosPago_Tercero .dx-lookup-field').first().click();

    await escribir(
        page
            .locator('.dx-overlay-content .dx-texteditor-input')
            .filter({
                visible: true
            })
            .nth(0),
        '222222222222',
        {
            reemplazar: false
        }
    );

    await page.waitForTimeout(2000);
    await seleccionarOpcion(page, TERCERO_TEXTO);
    await page.locator('#BtnGrabarDocumentosPago').first().click();

    // El número del pago lo asigna el sistema al guardar: se espera a que aparezca
    const documento = page.locator('#TxtDocumentosPago_Documento .dx-texteditor-input');

    await expect(documento.first(), 'No se asignó número al pago').not.toHaveValue('', {
        timeout: 20000
    });

    const numeroPago = await documento.first().inputValue();
    //Se descarga el pago de cartera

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

    await page.locator('#chkCartera_0 .dx-checkbox-icon').first().click();
    await page.locator('#chkCartera_1 .dx-checkbox-icon').first().click();
    await page.locator('#chkCartera_2 .dx-checkbox-icon').first().click();
    await page.locator('#chkCartera_3 .dx-checkbox-icon').first().click();

    await page
        .locator('#Btn_Descargar_Multiples_Documentos span')
        .filter({
            hasText: 'Descargar'
        })
        .first()
        .click();

    await page.locator('#txtDocumento_Pago_Concepto_1 .dx-icon.dx-icon-search').first().click();
    await page.waitForTimeout(1000);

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

    await page.waitForTimeout(2000);
    await page.keyboard.press('Enter');

    await escribir(page.locator('#txtdocumento_detalle_pago_cursor_1'), DETALLE_CARTERA, {
        reemplazar: false
    });

    await page.locator('#txtdocumento_detalle_pago_Boton_1 .dx-icon.dx-icon-check').first().click();
    await page.waitForTimeout(1000);
    var stringValue = page.locator('#txtdocumento_documento_pago_cursor_1');
    var numDocRef1 = await stringValue.first().inputValue();
    var stringValue = page.locator('#txtdocumento_detalle_pago_Valor_cursor_1');
    var precio1 = await stringValue.first().inputValue();
    var strPrecio1 = precio1.replace(/\./g, '').replace(',', '.');

    var stringValue = page.locator('#txtdocumento_documento_pago_cursor_2');
    var numDocRef2 = await stringValue.first().inputValue();
    var stringValue = page.locator('#txtdocumento_detalle_pago_Valor_cursor_2');
    var precio2 = await stringValue.first().inputValue();
    var strPrecio2 = precio2.replace(/\./g, '').replace(',', '.');

    var stringValue = page.locator('#txtdocumento_documento_pago_cursor_3');
    var numDocRef3 = await stringValue.first().inputValue();
    var stringValue = page.locator('#txtdocumento_detalle_pago_Valor_cursor_3');
    var precio3 = await stringValue.first().inputValue();
    var strPrecio3 = precio3.replace(/\./g, '').replace(',', '.');

    var stringValue = page.locator('#txtdocumento_documento_pago_cursor_4');
    var numDocRef4 = await stringValue.first().inputValue();
    var stringValue = page.locator('#txtdocumento_detalle_pago_Valor_cursor_4');
    var precio4 = await stringValue.first().inputValue();
    var strPrecio4 = precio4.replace(/\./g, '').replace(',', '.');

    var stringValue = page.locator('#txtDocumento_Pago_Naturaleza_cursor_1');
    var naturaleza1 = await stringValue.first().inputValue();
    stringValue = page.locator('#txtDocumento_Pago_Naturaleza_cursor_2');
    var naturaleza2 = await stringValue.first().inputValue();
    stringValue = page.locator('#txtDocumento_Pago_Naturaleza_cursor_3');
    var naturaleza3 = await stringValue.first().inputValue();
    stringValue = page.locator('#txtDocumento_Pago_Naturaleza_cursor_4');
    var naturaleza4 = await stringValue.first().inputValue();

    //Se ingresa la info del Movimiento Bancario
    await page.waitForTimeout(3000);

    await page.locator('#txtDocPago_Banco_FormaPago_1 .dx-icon.dx-icon-search').first().click();

    await page
        .locator('#gridF4FormaPagos td')
        .filter({
            hasText: FORMA_PAGO
        })
        .first()
        .click();

    await page.keyboard.press('Enter');
    await page.locator('#txtDocPago_Banco_Banco_1 .dx-icon.dx-icon-search').first().click();

    await page
        .locator('#gridF4Bancos td')
        .filter({
            hasText: BANCO
        })
        .first()
        .dblclick();

    await page.keyboard.press('Enter');

    await escribir(page.locator('#txtdocumento_DocRef_pago_DocRef_cursor_1'), DOC_REF, {
        reemplazar: false
    });

    if (naturaleza1 === NATURALEZA) {
        await page.locator('#txtDocPago_Banco_Naturaleza_cursor_1').first().dblclick();
        await page.keyboard.press('Control+A');
        await page.keyboard.press('Backspace');

        await escribir(page.locator('#txtDocPago_Banco_Naturaleza_cursor_1'), NATURALEZA_ALTERNA, {
            reemplazar: false
        });
    } else if (naturaleza1 === NATURALEZA_ALTERNA) {
        await page.locator('#txtDocPago_Banco_Naturaleza_cursor_1').first().dblclick();
        await page.keyboard.press('Control+A');
        await page.keyboard.press('Backspace');

        await escribir(page.locator('#txtDocPago_Banco_Naturaleza_cursor_1'), NATURALEZA, {
            reemplazar: false
        });
    }
    await page.locator('#txtdocumento_banco_pago_Valor_cursor_1').first().dblclick();

    await escribir(page.locator('#txtdocumento_banco_pago_Valor_cursor_1'), VALOR_BANCO_PRUEBA, {
        reemplazar: false
    });

    await page.locator('#txtdocumento_banco_pago_Boton_1 .dx-icon.dx-icon-check').first().click();
    await page.waitForTimeout(2000);
    await page.locator('#txtDocPago_Banco_FormaPago_2 .dx-icon.dx-icon-search').first().click();

    await page
        .locator('#gridF4FormaPagos td')
        .filter({
            hasText: FORMA_PAGO
        })
        .first()
        .dblclick();

    await page.keyboard.press('Enter');
    await page.locator('#txtDocPago_Banco_Banco_2 .dx-icon.dx-icon-search').first().click();

    await page
        .locator('#gridF4Bancos td')
        .filter({
            hasText: BANCO
        })
        .first()
        .dblclick();

    await page.keyboard.press('Enter');

    await escribir(page.locator('#txtdocumento_DocRef_pago_DocRef_cursor_2'), numDocRef2, {
        reemplazar: false
    });

    if (naturaleza2 === NATURALEZA) {
        await page.locator('#txtDocPago_Banco_Naturaleza_cursor_2').first().dblclick();
        await page.keyboard.press('Control+A');
        await page.keyboard.press('Backspace');

        await escribir(page.locator('#txtDocPago_Banco_Naturaleza_cursor_2'), NATURALEZA_ALTERNA, {
            reemplazar: false
        });
    } else if (naturaleza2 === NATURALEZA_ALTERNA) {
        await page.locator('#txtDocPago_Banco_Naturaleza_cursor_2').first().dblclick();
        await page.keyboard.press('Control+A');
        await page.keyboard.press('Backspace');

        await escribir(page.locator('#txtDocPago_Banco_Naturaleza_cursor_2'), NATURALEZA, {
            reemplazar: false
        });
    }
    await page.locator('#txtdocumento_banco_pago_Valor_cursor_2').first().dblclick();

    await escribir(page.locator('#txtdocumento_banco_pago_Valor_cursor_2'), strPrecio2, {
        reemplazar: false
    });

    await page.locator('#txtdocumento_banco_pago_Boton_2 .dx-icon.dx-icon-check').first().click();
    await page.waitForTimeout(2000);
    await page.locator('#txtDocPago_Banco_FormaPago_3 .dx-icon.dx-icon-search').first().click();

    await page
        .locator('#gridF4FormaPagos td')
        .filter({
            hasText: FORMA_PAGO
        })
        .first()
        .dblclick();

    await page.keyboard.press('Enter');
    await page.locator('#txtDocPago_Banco_Banco_3 .dx-icon.dx-icon-search').first().click();

    await page
        .locator('#gridF4Bancos td')
        .filter({
            hasText: BANCO
        })
        .first()
        .dblclick();

    await page.keyboard.press('Enter');

    await escribir(page.locator('#txtdocumento_DocRef_pago_DocRef_cursor_3'), numDocRef3, {
        reemplazar: false
    });

    if (naturaleza3 === NATURALEZA) {
        await page.locator('#txtDocPago_Banco_Naturaleza_cursor_3').first().dblclick();
        await page.keyboard.press('Control+A');
        await page.keyboard.press('Backspace');

        await escribir(page.locator('#txtDocPago_Banco_Naturaleza_cursor_3'), NATURALEZA_ALTERNA, {
            reemplazar: false
        });
    } else if (naturaleza3 === NATURALEZA_ALTERNA) {
        await page.locator('#txtDocPago_Banco_Naturaleza_cursor_3').first().dblclick();
        await page.keyboard.press('Control+A');
        await page.keyboard.press('Backspace');

        await escribir(page.locator('#txtDocPago_Banco_Naturaleza_cursor_3'), NATURALEZA, {
            reemplazar: false
        });
    }
    await page.locator('#txtdocumento_banco_pago_Valor_cursor_3').first().dblclick();

    await escribir(page.locator('#txtdocumento_banco_pago_Valor_cursor_3'), strPrecio3, {
        reemplazar: false
    });

    await page.locator('#txtdocumento_banco_pago_Boton_3 .dx-icon.dx-icon-check').first().click();
    await page.waitForTimeout(2000);
    await page.locator('#txtDocPago_Banco_FormaPago_4 .dx-icon.dx-icon-search').first().click();

    await page
        .locator('#gridF4FormaPagos td')
        .filter({
            hasText: FORMA_PAGO
        })
        .first()
        .dblclick();

    await page.keyboard.press('Enter');
    await page.locator('#txtDocPago_Banco_Banco_4 .dx-icon.dx-icon-search').first().click();

    await page
        .locator('#gridF4Bancos td')
        .filter({
            hasText: BANCO
        })
        .first()
        .dblclick();

    await page.keyboard.press('Enter');

    await escribir(page.locator('#txtdocumento_DocRef_pago_DocRef_cursor_4'), numDocRef4, {
        reemplazar: false
    });

    if (naturaleza4 === NATURALEZA) {
        await page.locator('#txtDocPago_Banco_Naturaleza_cursor_4').first().dblclick();
        await page.keyboard.press('Control+A');
        await page.keyboard.press('Backspace');

        await escribir(page.locator('#txtDocPago_Banco_Naturaleza_cursor_4'), NATURALEZA_ALTERNA, {
            reemplazar: false
        });
    } else if (naturaleza4 === NATURALEZA_ALTERNA) {
        await page.locator('#txtDocPago_Banco_Naturaleza_cursor_4').first().dblclick();
        await page.keyboard.press('Control+A');
        await page.keyboard.press('Backspace');

        await escribir(page.locator('#txtDocPago_Banco_Naturaleza_cursor_4'), NATURALEZA, {
            reemplazar: false
        });
    }
    await page.locator('#txtdocumento_banco_pago_Valor_cursor_4').first().dblclick();

    await escribir(page.locator('#txtdocumento_banco_pago_Valor_cursor_4'), strPrecio4, {
        reemplazar: false
    });

    await page.locator('#txtdocumento_banco_pago_Boton_4 .dx-icon.dx-icon-check').first().click();
    await page.waitForTimeout(2000);

    await escribir(page.locator('#TxtDocumentosPago_Observaciones .dx-texteditor-input'), OBSERVACION_PAGOS, {
        reemplazar: false
    });

    await page.locator('#BtnGrabarDocumentosPago').first().click();
    await page.waitForTimeout(1000);

    await page
        .locator('#BtnCerrarDocumentosPago span')
        .filter({
            hasText: 'Atras'
        })
        .first()
        .click();

    await page.waitForTimeout(4000);

    await page
        .locator('#ListagridDocumentosPago [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]')
        .first()
        .click();

    await page.waitForTimeout(5000);
    await page.locator('#txtdocumento_DocRef_pago_DocRef_cursor_1').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtdocumento_DocRef_pago_DocRef_cursor_1'), numDocRef1, {
        reemplazar: false
    });

    await page.locator('#txtdocumento_banco_pago_Valor_cursor_1').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtdocumento_banco_pago_Valor_cursor_1'), strPrecio1, {
        reemplazar: false
    });

    await page.keyboard.press('Enter');
    await page.locator('#txtdocumento_banco_pago_Boton_1 .dx-icon.dx-icon-check').first().click();

    await escribir(page.locator('#TxtDocumentosPago_Observaciones .dx-texteditor-input'), OBSERVACION_ACTUALIZADA, {
        reemplazar: false
    });

    await page.waitForTimeout(4000);
    await page.locator('#BtnGrabarDocumentosPago').first().click();
    await page.waitForTimeout(2000);
    await cerrarPestana(page);
    await cerrarSesion(page);
}

async function ejecutarPruebaEgresosConVariosPagos(page, config, ingresar) {
    //Crear el encabezado
    await ingresar(page, config);
    await abrirMovimiento(page, 'PAGOS');
    await page.locator('#ListagridDocumentosPago .dx-icon.dx-icon-add').first().click();
    await page.waitForTimeout(2000);
    await page.locator('#TxtDocumentosPago_Transaccion .dx-lookup-field').first().click();
    await seleccionarOpcion(page, TX_EGRESO);
    await page.locator('#TxtDocumentosPago_Tercero .dx-lookup-field').first().click();

    await escribir(
        page
            .locator('.dx-overlay-content .dx-texteditor-input')
            .filter({
                visible: true
            })
            .nth(0),
        '222222222222',
        {
            reemplazar: false
        }
    );

    await page.waitForTimeout(2000);
    await seleccionarOpcion(page, TERCERO_TEXTO);
    await page.locator('#BtnGrabarDocumentosPago').first().click();

    // El número del pago lo asigna el sistema al guardar: se espera a que aparezca
    const documento = page.locator('#TxtDocumentosPago_Documento .dx-texteditor-input');

    await expect(documento.first(), 'No se asignó número al pago').not.toHaveValue('', {
        timeout: 20000
    });

    const numeroPago = await documento.first().inputValue();
    //Se descarga el pago de cartera

    await cerrarPestana(page);
    await abrirMovimiento(page, 'PAGOS');
    await page.locator('#filtros_DocumentoPago_NumeroDocumento .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#filtros_DocumentoPago_NumeroDocumento .dx-texteditor-input'), numeroPago, {
        reemplazar: false
    });

    await page
        .locator('#PnlConsultaDocumentosPago span')
        .filter({
            hasText: 'Consultar'
        })
        .first()
        .click();

    await page.waitForTimeout(3000);

    await escribir(page.locator('#ListagridDocumentosPago .dx-texteditor-input'), FILTRO_TX_EGRESO, {
        reemplazar: false
    });

    await page.waitForTimeout(2000);

    await page
        .locator('#ListagridDocumentosPago [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]')
        .first()
        .click();

    await page.locator('#chkCartera_0 .dx-checkbox-icon').first().click();
    await page.locator('#chkCartera_1 .dx-checkbox-icon').first().click();
    await page.locator('#chkCartera_2 .dx-checkbox-icon').first().click();
    await page.locator('#chkCartera_3 .dx-checkbox-icon').first().click();

    await page
        .locator('#Btn_Descargar_Multiples_Documentos span')
        .filter({
            hasText: 'Descargar'
        })
        .first()
        .click();

    await page.locator('#txtDocumento_Pago_Concepto_1 .dx-icon.dx-icon-search').first().click();
    await page.waitForTimeout(1000);

    await page
        .locator('#gridF4Conceptos td')
        .filter({
            hasText: CONCEPTO_PAGO
        })
        .first()
        .click();

    await page.keyboard.press('Enter');
    await page.locator('#txtDocumento_Pago_Naturaleza_1 .dx-icon.dx-icon-search').first().click();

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

    await page.keyboard.press('Enter');
    await page.keyboard.press('Enter');
    await page.keyboard.press('Enter');
    await page.waitForTimeout(1000);
    var stringValue = page.locator('#txtdocumento_documento_pago_cursor_1');
    var numDocRef1 = await stringValue.first().inputValue();
    var stringValue = page.locator('#txtdocumento_detalle_pago_Valor_cursor_1');
    var precio1 = await stringValue.first().inputValue();
    var strPrecio1 = precio1.replace(/\./g, '').replace(',', '.');

    var stringValue = page.locator('#txtdocumento_documento_pago_cursor_2');
    var numDocRef2 = await stringValue.first().inputValue();
    var stringValue = page.locator('#txtdocumento_detalle_pago_Valor_cursor_2');
    var precio2 = await stringValue.first().inputValue();
    var strPrecio2 = precio2.replace(/\./g, '').replace(',', '.');

    var stringValue = page.locator('#txtdocumento_documento_pago_cursor_3');
    var numDocRef3 = await stringValue.first().inputValue();
    var stringValue = page.locator('#txtdocumento_detalle_pago_Valor_cursor_3');
    var precio3 = await stringValue.first().inputValue();
    var strPrecio3 = precio3.replace(/\./g, '').replace(',', '.');

    var stringValue = page.locator('#txtdocumento_documento_pago_cursor_4');
    var numDocRef4 = await stringValue.first().inputValue();
    var stringValue = page.locator('#txtdocumento_detalle_pago_Valor_cursor_4');
    var precio4 = await stringValue.first().inputValue();
    var strPrecio4 = precio4.replace(/\./g, '').replace(',', '.');

    var stringValue = page.locator('#txtDocumento_Pago_Naturaleza_cursor_1');
    var naturaleza1 = await stringValue.first().inputValue();
    stringValue = page.locator('#txtDocumento_Pago_Naturaleza_cursor_2');
    var naturaleza2 = await stringValue.first().inputValue();
    stringValue = page.locator('#txtDocumento_Pago_Naturaleza_cursor_3');
    var naturaleza3 = await stringValue.first().inputValue();
    stringValue = page.locator('#txtDocumento_Pago_Naturaleza_cursor_4');
    var naturaleza4 = await stringValue.first().inputValue();

    //Se ingresa la info del Movimiento Bancario
    await page.waitForTimeout(3000);

    await page.locator('#txtDocPago_Banco_FormaPago_1 .dx-icon.dx-icon-search').first().click();

    await page
        .locator('#gridF4FormaPagos td')
        .filter({
            hasText: FORMA_PAGO
        })
        .first()
        .click();

    await page.keyboard.press('Enter');
    await page.locator('#txtDocPago_Banco_Banco_1 .dx-icon.dx-icon-search').first().click();

    await page
        .locator('#gridF4Bancos td')
        .filter({
            hasText: BANCO
        })
        .first()
        .dblclick();

    await page.keyboard.press('Enter');

    await escribir(page.locator('#txtdocumento_DocRef_pago_DocRef_cursor_1'), DOC_REF, {
        reemplazar: false
    });

    if (naturaleza1 === NATURALEZA) {
        await page.locator('#txtDocPago_Banco_Naturaleza_cursor_1').first().dblclick();
        await page.keyboard.press('Control+A');
        await page.keyboard.press('Backspace');

        await escribir(page.locator('#txtDocPago_Banco_Naturaleza_cursor_1'), NATURALEZA_ALTERNA, {
            reemplazar: false
        });
    } else if (naturaleza1 === NATURALEZA_ALTERNA) {
        await page.locator('#txtDocPago_Banco_Naturaleza_cursor_1').first().dblclick();
        await page.keyboard.press('Control+A');
        await page.keyboard.press('Backspace');

        await escribir(page.locator('#txtDocPago_Banco_Naturaleza_cursor_1'), NATURALEZA, {
            reemplazar: false
        });
    }
    await page.locator('#txtdocumento_banco_pago_Valor_cursor_1').first().dblclick();

    await escribir(page.locator('#txtdocumento_banco_pago_Valor_cursor_1'), VALOR_BANCO_PRUEBA, {
        reemplazar: false
    });

    await page.locator('#txtdocumento_banco_pago_Boton_1 .dx-icon.dx-icon-check').first().click();
    await page.waitForTimeout(2000);
    await page.locator('#txtDocPago_Banco_FormaPago_2 .dx-icon.dx-icon-search').first().click();

    await page
        .locator('#gridF4FormaPagos td')
        .filter({
            hasText: FORMA_PAGO
        })
        .first()
        .dblclick();

    await page.keyboard.press('Enter');
    await page.locator('#txtDocPago_Banco_Banco_2 .dx-icon.dx-icon-search').first().click();

    await page
        .locator('#gridF4Bancos td')
        .filter({
            hasText: BANCO
        })
        .first()
        .dblclick();

    await page.keyboard.press('Enter');

    await escribir(page.locator('#txtdocumento_DocRef_pago_DocRef_cursor_2'), numDocRef2, {
        reemplazar: false
    });

    if (naturaleza2 === NATURALEZA) {
        await page.locator('#txtDocPago_Banco_Naturaleza_cursor_2').first().dblclick();
        await page.keyboard.press('Control+A');
        await page.keyboard.press('Backspace');

        await escribir(page.locator('#txtDocPago_Banco_Naturaleza_cursor_2'), NATURALEZA_ALTERNA, {
            reemplazar: false
        });
    } else if (naturaleza2 === NATURALEZA_ALTERNA) {
        await page.locator('#txtDocPago_Banco_Naturaleza_cursor_2').first().dblclick();
        await page.keyboard.press('Control+A');
        await page.keyboard.press('Backspace');

        await escribir(page.locator('#txtDocPago_Banco_Naturaleza_cursor_2'), NATURALEZA, {
            reemplazar: false
        });
    }
    await page.locator('#txtdocumento_banco_pago_Valor_cursor_2').first().dblclick();

    await escribir(page.locator('#txtdocumento_banco_pago_Valor_cursor_2'), strPrecio2, {
        reemplazar: false
    });

    await page.locator('#txtdocumento_banco_pago_Boton_2 .dx-icon.dx-icon-check').first().click();
    await page.waitForTimeout(2000);
    await page.locator('#txtDocPago_Banco_FormaPago_3 .dx-icon.dx-icon-search').first().click();

    await page
        .locator('#gridF4FormaPagos td')
        .filter({
            hasText: FORMA_PAGO
        })
        .first()
        .dblclick();

    await page.keyboard.press('Enter');
    await page.locator('#txtDocPago_Banco_Banco_3 .dx-icon.dx-icon-search').first().click();

    await page
        .locator('#gridF4Bancos td')
        .filter({
            hasText: BANCO
        })
        .first()
        .dblclick();

    await page.keyboard.press('Enter');

    await escribir(page.locator('#txtdocumento_DocRef_pago_DocRef_cursor_3'), numDocRef3, {
        reemplazar: false
    });

    if (naturaleza3 === NATURALEZA) {
        await page.locator('#txtDocPago_Banco_Naturaleza_cursor_3').first().dblclick();
        await page.keyboard.press('Control+A');
        await page.keyboard.press('Backspace');

        await escribir(page.locator('#txtDocPago_Banco_Naturaleza_cursor_3'), NATURALEZA_ALTERNA, {
            reemplazar: false
        });
    } else if (naturaleza3 === NATURALEZA_ALTERNA) {
        await page.locator('#txtDocPago_Banco_Naturaleza_cursor_3').first().dblclick();
        await page.keyboard.press('Control+A');
        await page.keyboard.press('Backspace');

        await escribir(page.locator('#txtDocPago_Banco_Naturaleza_cursor_3'), NATURALEZA, {
            reemplazar: false
        });
    }
    await page.locator('#txtdocumento_banco_pago_Valor_cursor_3').first().dblclick();

    await escribir(page.locator('#txtdocumento_banco_pago_Valor_cursor_3'), strPrecio3, {
        reemplazar: false
    });

    await page.locator('#txtdocumento_banco_pago_Boton_3 .dx-icon.dx-icon-check').first().click();
    await page.waitForTimeout(2000);
    await page.locator('#txtDocPago_Banco_FormaPago_4 .dx-icon.dx-icon-search').first().click();

    await page
        .locator('#gridF4FormaPagos td')
        .filter({
            hasText: FORMA_PAGO
        })
        .first()
        .dblclick();

    await page.keyboard.press('Enter');
    await page.locator('#txtDocPago_Banco_Banco_4 .dx-icon.dx-icon-search').first().click();

    await page
        .locator('#gridF4Bancos td')
        .filter({
            hasText: BANCO
        })
        .first()
        .dblclick();

    await page.keyboard.press('Enter');

    await escribir(page.locator('#txtdocumento_DocRef_pago_DocRef_cursor_4'), numDocRef4, {
        reemplazar: false
    });

    if (naturaleza4 === NATURALEZA) {
        await page.locator('#txtDocPago_Banco_Naturaleza_cursor_4').first().dblclick();
        await page.keyboard.press('Control+A');
        await page.keyboard.press('Backspace');

        await escribir(page.locator('#txtDocPago_Banco_Naturaleza_cursor_4'), NATURALEZA_ALTERNA, {
            reemplazar: false
        });
    } else if (naturaleza4 === NATURALEZA_ALTERNA) {
        await page.locator('#txtDocPago_Banco_Naturaleza_cursor_4').first().dblclick();
        await page.keyboard.press('Control+A');
        await page.keyboard.press('Backspace');

        await escribir(page.locator('#txtDocPago_Banco_Naturaleza_cursor_4'), NATURALEZA, {
            reemplazar: false
        });
    }
    await page.locator('#txtdocumento_banco_pago_Valor_cursor_4').first().dblclick();

    await escribir(page.locator('#txtdocumento_banco_pago_Valor_cursor_4'), strPrecio4, {
        reemplazar: false
    });

    await page.locator('#txtdocumento_banco_pago_Boton_4 .dx-icon.dx-icon-check').first().click();
    await page.waitForTimeout(2000);

    await escribir(page.locator('#TxtDocumentosPago_Observaciones .dx-texteditor-input'), OBSERVACION_PAGOS, {
        reemplazar: false
    });

    await page.locator('#BtnGrabarDocumentosPago').first().click();
    await page.waitForTimeout(1000);

    await page
        .locator('#BtnCerrarDocumentosPago span')
        .filter({
            hasText: 'Atras'
        })
        .first()
        .click();

    await page.waitForTimeout(4000);

    await page
        .locator('#ListagridDocumentosPago [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]')
        .first()
        .click();

    await page.waitForTimeout(5000);
    await page.locator('#txtdocumento_DocRef_pago_DocRef_cursor_1').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtdocumento_DocRef_pago_DocRef_cursor_1'), numDocRef1, {
        reemplazar: false
    });

    await page.locator('#txtdocumento_banco_pago_Valor_cursor_1').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtdocumento_banco_pago_Valor_cursor_1'), strPrecio1, {
        reemplazar: false
    });

    await page.keyboard.press('Enter');
    await page.locator('#txtdocumento_banco_pago_Boton_1 .dx-icon.dx-icon-check').first().click();

    await escribir(page.locator('#TxtDocumentosPago_Observaciones .dx-texteditor-input'), OBSERVACION_ACTUALIZADA, {
        reemplazar: false
    });

    await page.waitForTimeout(4000);
    await page.locator('#BtnGrabarDocumentosPago').first().click();
    await page.waitForTimeout(2000);
    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba Pagos - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteAdminConfig.pagina);
    });

    test('Prueba CRUD Pago - Recibo de Caja - Test HappgiLite', async ({ page }) => {
        await ejecutarPruebaReciboDeCaja(page, testHappgiLiteAdminConfig, ingresarAplicacion);
    });

    test('Prueba CRUD Pago - Recibo de Caja con varios Pagos - Test HappgiLite', async ({ page }) => {
        await ejecutarPruebaReciboDeCajaConVariosPagos(page, testHappgiLiteAdminConfig, ingresarAplicacion);
    });

    test('CRUD Pago - Egresos con varios pagos - Test HappgiLite', async ({ page }) => {
        await ejecutarPruebaEgresosConVariosPagos(page, testHappgiLiteAdminConfig, ingresarAplicacion);
    });

    // fixture `Prueba Pagos - MiHappgi`
    //     .page(miHappgiAdminConfig.pagina);

    // test('Prueba CRUD Pago - Recibo de Caja - MiHappgi', async t => {
    //     await ejecutarPruebaReciboDeCaja(t, miHappgiAdminConfig, ingresarAplicacionMiHappgi);
    // });

    // test('Prueba CRUD Pago - Recibo de Caja con varios Pagos - MiHappgi', async t => {
    //     await ejecutarPruebaReciboDeCajaConVariosPagos(t, miHappgiAdminConfig, ingresarAplicacionMiHappgi);
    // });

    // test('CRUD Pago - Egresos con varios pagos - MiHappgi', async t => {
    //     await ejecutarPruebaEgresosConVariosPagos(t, miHappgiAdminConfig, ingresarAplicacionMiHappgi);
    // });
});
