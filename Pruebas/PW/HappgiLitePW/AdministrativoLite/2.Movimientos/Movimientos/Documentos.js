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
    escribir,
    existe
} from '../../../../../../Funciones/HelpersHappgiPW.js';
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
// En 8901 la 01FE se llama FACTURA DE VENTA ELECTRÓNICA
const TX_DOCUMENTO_ENVIO = '01FE';
const TX_DOCUMENTO_ENVIO_TEXTO = '01FE - FACTURA DE VENTA ELECTRÓNICA';
const TERCERO_FILTRO = 'hgi';
const TERCERO_TEXTO = '811021438 - HGI S.A.S';
// 8901 no tiene el producto 010203 de 8902; 01 = PRUEBA (sin IVA)
const PRODUCTO = '01';
const CANTIDAD = '1';
const VALOR_UNITARIO = '1000';

async function ejecutarPruebaDocumentos(page, config, ingresar) {
    await ingresar(page, config);
    await abrirMovimiento(page, 'DOCUMENTOS');
    await page.locator('#ListagridDocumentos .dx-icon.dx-icon-add').first().click();
    await page.locator('#Documento_Transaccion .dx-lookup-field').first().click();
    await page.waitForTimeout(3000);

    await filtrarPor(page, TX_DOCUMENTO);
    await page.waitForTimeout(2000);
    await seleccionarOpcion(page, TX_DOCUMENTO_TEXTO);

    await page
        .locator('#BtnGuardarDocumento span')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);
    await page.locator('#txtDocumento_Fecha_Vence .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    const today = new Date();
    const formattedDate = today.toISOString().split('T')[0];

    await escribir(page.locator('#txtDocumento_Fecha_Vence .dx-texteditor-input'), formattedDate, {
        reemplazar: false
    });

    await escribir(page.locator('#txtDocumento_Descuento .dx-texteditor-input'), DESCUENTO, {
        reemplazar: false
    });

    await page
        .locator('#BtnGuardarDocumento span')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);

    const documento = page.locator('#txtDocumento .dx-texteditor-input');
    const numero = await documento.first().inputValue();

    await escribir(page.locator('#txtDocumento_Detalle_Producto_cursor_1'), PRODUCTO_1, {
        reemplazar: false
    });

    await page.keyboard.press('Enter');
    await page.keyboard.press('Enter');

    await escribir(page.locator('#txtDocumento_Detalle_Cantidad_cursor_1'), CANTIDAD_1, {
        reemplazar: false
    });

    await page.keyboard.press('Enter');
    await page.locator('#txtDocumento_Detalle_ValorUnitario_cursor_1').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtDocumento_Detalle_ValorUnitario_cursor_1'), VALOR_UNITARIO_1, {
        reemplazar: false
    });

    await page.locator('#txtDocumento_Detalle_Boton_1 .dx-icon.dx-icon-check').first().click();
    await page.waitForTimeout(3000);

    await expect(
        page.locator('#txtDocumento_Detalle_Boton_1 .dx-icon.dx-icon-check').first(),
        'Sigue en la primera línea'
    ).toBeHidden();

    await escribir(page.locator('#txtDocumento_Detalle_Producto_cursor_2'), PRODUCTO_2, {
        reemplazar: false
    });

    await page.keyboard.press('Enter');
    await page.keyboard.press('Enter');

    await escribir(page.locator('#txtDocumento_Detalle_Cantidad_cursor_2'), CANTIDAD_2, {
        reemplazar: false
    });

    await page.keyboard.press('Enter');
    await page.locator('#txtDocumento_Detalle_ValorUnitario_cursor_2').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtDocumento_Detalle_ValorUnitario_cursor_2'), VALOR_UNITARIO_2, {
        reemplazar: false
    });

    await page.locator('#txtDocumento_Detalle_Boton_2 .dx-icon.dx-icon-check').first().click();
    await page.waitForTimeout(3000);

    await expect(
        page.locator('#txtDocumento_Detalle_Boton_2 .dx-icon.dx-icon-check').first(),
        'Sigue en la segunda línea'
    ).toBeHidden();

    await escribir(page.locator('#txtDocumento_Detalle_Producto_cursor_3'), PRODUCTO_3, {
        reemplazar: false
    });

    await page.keyboard.press('Enter');
    await page.keyboard.press('Enter');

    await escribir(page.locator('#txtDocumento_Detalle_Cantidad_cursor_3'), CANTIDAD_3, {
        reemplazar: false
    });

    await page.keyboard.press('Enter');
    await page.locator('#txtDocumento_Detalle_ValorUnitario_cursor_3').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtDocumento_Detalle_ValorUnitario_cursor_3'), VALOR_UNITARIO_3, {
        reemplazar: false
    });

    await page.locator('#txtDocumento_Detalle_Boton_3 .dx-icon.dx-icon-check').first().click();
    await page.waitForTimeout(3000);

    await expect(
        page.locator('#txtDocumento_Detalle_Boton_3 .dx-icon.dx-icon-check').first(),
        'Sigue en la tercera línea'
    ).toBeHidden();

    await escribir(page.locator('#txtDocumento_Detalle_Producto_cursor_4'), PRODUCTO_4, {
        reemplazar: false
    });

    await page.keyboard.press('Enter');
    await page.keyboard.press('Enter');

    await escribir(page.locator('#txtDocumento_Detalle_Cantidad_cursor_4'), CANTIDAD_4, {
        reemplazar: false
    });

    await page.keyboard.press('Enter');
    await page.locator('#txtDocumento_Detalle_ValorUnitario_cursor_4').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtDocumento_Detalle_ValorUnitario_cursor_4'), VALOR_UNITARIO_4, {
        reemplazar: false
    });

    await page.locator('#txtDocumento_Detalle_Boton_4 .dx-icon.dx-icon-check').first().click();
    await page.waitForTimeout(1500);

    await page
        .locator('#BtnGuardarDocumento span')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await cerrarPestana(page);
    await page.waitForTimeout(3000);
    await abrirMovimiento(page, 'DOCUMENTOS');

    await page
        .locator('#ButtonConsultar span')
        .filter({
            hasText: 'Consultar'
        })
        .first()
        .click();

    await page.waitForTimeout(4000);
    await page.locator('#ListagridDocumentos .dx-texteditor-input').nth(1).click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#ListagridDocumentos .dx-texteditor-input').nth(1), PREFIJO_DOCUMENTO + numero, {
        reemplazar: false
    });

    await page.waitForTimeout(6000);

    await expect(
        page
            .locator('td')
            .filter({
                hasText: PREFIJO_DOCUMENTO + numero
            })
            .first(),
        'no se encuentra el documento'
    ).toBeAttached();

    await page.waitForTimeout(3000);

    await page
        .locator('#ListagridDocumentos [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]')
        .first()
        .click();

    await page.waitForTimeout(4000);

    const button = page.locator('#BtnImprimirDocumento');
    const ariaDisabledValue = await button.first().getAttribute('aria-disabled');
    if (
        page.locator('#frmDocumento label').filter({
            hasText: 'No recibido'
        })
    ) {
        await expect(
            ariaDisabledValue,
            'El botón imprimir está  habilitado sin el documento haber sido enviado a la DIAN'
        ).toEqual('true');
    }

    await page.waitForTimeout(3000);
    await page.locator('#txtDocumento_Detalle_Cantidad_cursor_1').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtDocumento_Detalle_Cantidad_cursor_1'), CANTIDAD_EDIT_1, {
        reemplazar: false
    });

    await page.keyboard.press('Enter');
    await page.locator('#txtDocumento_Detalle_Boton_1 .dx-icon.dx-icon-check').first().click();
    await page.waitForTimeout(4000);
    await page.locator('#txtDocumento_Detalle_Cantidad_cursor_2').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtDocumento_Detalle_Cantidad_cursor_2'), CANTIDAD_EDIT_2, {
        reemplazar: false
    });

    await page.keyboard.press('Enter');
    await page.locator('#txtDocumento_Detalle_Boton_2 .dx-icon.dx-icon-check').first().click();
    await page.waitForTimeout(4000);

    await page
        .locator('#BtnGuardarDocumento div')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await cerrarPestana(page);
    await page.waitForTimeout(3000);
    await abrirMovimiento(page, 'DOCUMENTOS');

    await page
        .locator('#ButtonConsultar span')
        .filter({
            hasText: 'Consultar'
        })
        .first()
        .click();

    await page.waitForTimeout(4000);
    await page.locator('#ListagridDocumentos .dx-texteditor-input').nth(1).click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#ListagridDocumentos .dx-texteditor-input').nth(1), PREFIJO_DOCUMENTO + numero, {
        reemplazar: false
    });

    await page.waitForTimeout(3000);

    await page
        .locator('#ListagridDocumentos [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]')
        .first()
        .click();

    await page.waitForTimeout(5000);
    await expect(page.locator('#txtDocumento_Detalle_Cantidad_cursor_1').first()).toHaveValue(CANTIDAD_EDIT_1);
    await expect(page.locator('#txtDocumento_Detalle_Cantidad_cursor_2').first()).toHaveValue(CANTIDAD_EDIT_2);

    await page
        .locator('#BtnEliminarDocumento div')
        .filter({
            hasText: 'Eliminar'
        })
        .first()
        .click();

    await page
        .locator('.swal2-actions button')
        .filter({
            hasText: 'Aceptar'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);

    await cerrarPestana(page);
    await cerrarSesion(page);
}

async function ejecutarPruebaENVIODocumentos(page, config, ingresar) {
    await ingresar(page, config);
    await abrirMovimiento(page, 'DOCUMENTOS');
    await page.waitForTimeout(4000);
    await page.locator('#ListagridDocumentos .dx-icon.dx-icon-add').first().click();
    await page.locator('#Documento_Transaccion .dx-lookup-field').first().click();

    await filtrarPor(page, TX_DOCUMENTO_ENVIO);
    await page.waitForTimeout(1500);
    await seleccionarOpcion(page, TX_DOCUMENTO_ENVIO_TEXTO);
    await page.locator('#Documento_Tercero .dx-lookup-field').first().click();

    await filtrarPor(page, TERCERO_FILTRO);
    await seleccionarOpcion(page, TERCERO_TEXTO);

    await page
        .locator('#BtnGuardarDocumento span')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);
    await page.waitForTimeout(3000);

    const documento = page.locator('#txtDocumento .dx-texteditor-input');
    const numero = await documento.first().inputValue();

    await escribir(page.locator('#txtDocumento_Detalle_Producto_cursor_1'), PRODUCTO, {
        reemplazar: false
    });

    await page.keyboard.press('Enter');
    await page.keyboard.press('Enter');

    await escribir(page.locator('#txtDocumento_Detalle_Cantidad_cursor_1'), CANTIDAD, {
        reemplazar: false
    });

    await page.keyboard.press('Enter');

    await escribir(page.locator('#txtDocumento_Detalle_ValorUnitario_cursor_1'), VALOR_UNITARIO, {
        reemplazar: false
    });

    await page.keyboard.press('Enter');
    await page.keyboard.press('Enter');

    await page
        .locator('#BtnGuardarDocumento div')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.locator('#BtnDian .dx-icon.dx-icon-spindown').first().click();

    await page
        .locator('[title="Enviar"] div')
        .filter({
            hasText: 'Enviar'
        })
        .first()
        .click();

    await page.waitForTimeout(5000);

    const texto = page.locator('.swal2-popup.swal2-modal.swal2-show');
    if (await existe(texto)) {
        const textoMensaje = await page.locator('#swal2-content').first().innerText();
        await expect(textoMensaje.exists, 'No se pudo enviar el documento por el error: ' + textoMensaje).toBeFalsy();
    }

    await page.waitForTimeout(1500);
    await cerrarPestana(page);
    await abrirMovimiento(page, 'DOCUMENTOS');
    await page.locator('#ListagridDocumentos .dx-context-menu-container-border').first().click();

    await page
        .locator('[data-bind="dxControlsDescendantBindings: true"] span')
        .filter({
            hasText: 'Igual'
        })
        .first()
        .click();

    await page.locator('#ListagridDocumentos .dx-texteditor-input').nth(1).dblclick();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#ListagridDocumentos .dx-texteditor-input').nth(1), PREFIJO_DOCUMENTO + numero, {
        reemplazar: false
    });

    await page
        .locator('#PnlConsultaDocumentos span')
        .filter({
            hasText: 'Consultar'
        })
        .first()
        .click();

    await page.waitForTimeout(6000);

    await expect(
        page
            .locator('td')
            .filter({
                hasText: PREFIJO_DOCUMENTO + numero
            })
            .first(),
        'no se encuentra el documento'
    ).toBeAttached();

    await page.waitForTimeout(3000);

    await page
        .locator('#ListagridDocumentos [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]')
        .first()
        .click();

    await page.waitForTimeout(3000);
    await page.locator('#BtnDian .dx-icon.dx-icon-spindown').first().click();

    await expect(
        page
            .locator('[title="XML"] div')
            .filter({
                hasText: 'XML'
            })
            .first(),
        'No se envió a la DIAN'
    ).toBeVisible();

    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba Documentos - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteAdminConfig.pagina);
    });

    test('Prueba Documentos testhappgilite admin - Test HappgiLite', async ({ page }) => {
        await ejecutarPruebaDocumentos(page, testHappgiLiteAdminConfig, ingresarAplicacion);
    });

    test('Prueba ENVIO Documentos testHappgi - Test HappgiLite', async ({ page }) => {
        await ejecutarPruebaENVIODocumentos(page, testHappgiLiteAdminConfig, ingresarAplicacion);
    });

    // fixture `Prueba Documentos - MiHappgi`
    //     .page(miHappgiAdminConfig.pagina);

    // test('Prueba Documentos testhappgilite admin - MiHappgi', async t => {
    //     await ejecutarPruebaDocumentos(t, miHappgiAdminConfig, ingresarAplicacionMiHappgi);
    // });

    // test('Prueba ENVIO Documentos testHappgi - MiHappgi', async t => {
    //     await ejecutarPruebaENVIODocumentos(t, miHappgiAdminConfig, ingresarAplicacionMiHappgi);
    // });
});
