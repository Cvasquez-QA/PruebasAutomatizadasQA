import {
    test,
    expect,
    cerrarPestana,
    cerrarSesion,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    entrarIframe,
    iframeTab,
    escribir
} from '../../../../../Funciones/HelpersHappgiPW.js';
import { testHappgiPosConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

async function ejecutarPruebaValoresDocumento1Detalle(page, config, ingresar) {
    await ingresar(page, config);

    await page
        .locator('a')
        .filter({
            hasText: 'Movimientos'
        })
        .first()
        .click();

    await page
        .locator('a')
        .filter({
            hasText: 'DOCUMENTOS'
        })
        .first()
        .click();

    await page.waitForTimeout(1500);
    await entrarIframe(page, iframeTab(page));
    await page.waitForTimeout(1500);
    await page.locator('#ListagridDocumentos .dx-icon.dx-icon-add').first().click();
    await page.locator('#Documento_Transaccion .dx-lookup-field').first().click();
    await page.waitForTimeout(3000);

    await escribir(page.locator('.dx-texteditor-input-container').nth(57).locator('.dx-texteditor-input'), '25', {
        reemplazar: false
    });

    await page.waitForTimeout(3000);

    await page
        .locator('div')
        .filter({
            hasText: '25 - VALIDACIÓN CAMPOS'
        })
        .nth(9)
        .click();

    await page.locator('#txtDocumento_Fecha_Vence .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtDocumento_Fecha_Vence .dx-texteditor-input'), config.fecha, {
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
    const documento = page.locator(
        '[data-ng-include^="\\\'/Views/Pages/Administrativo/Documentos/Documentos"] .form-control'
    );
    const numero = await documento.first().inputValue();
    await page.locator('#txtDocumento_Detalle_Producto_1 .dx-icon.dx-icon-search').first().click();

    await page
        .locator('#gridF4Productos td')
        .filter({
            hasText: '01'
        })
        .first()
        .click();

    await page.keyboard.press('Enter');
    await page.locator('#txtDocumento_Detalle_Boton_1 .dx-icon.dx-icon-check').first().click();

    await page
        .locator('#BtnGuardarDocumento span')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.locator('#TabsMenu .dx-icon.dx-icon-close').first().click();

    await page
        .locator('a')
        .filter({
            hasText: 'Movimientos'
        })
        .first()
        .click();

    await page
        .locator('a')
        .filter({
            hasText: 'DOCUMENTOS'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);
    await page.locator('#filtros_Documento_NumeroDocumento .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#filtros_Documento_NumeroDocumento .dx-texteditor-input'), numero, {
        reemplazar: false
    });

    await page
        .locator('#PnlConsultaDocumentos span')
        .filter({
            hasText: 'Consultar'
        })
        .first()
        .click();

    await page.waitForTimeout(3000);

    await expect(
        page
            .locator('td')
            .filter({
                hasText: 'SETP - ' + numero
            })
            .first(),
        'no se encuentra el documento'
    ).toBeAttached();

    await page.waitForTimeout(3000);

    await escribir(page.locator('#ListagridDocumentos .dx-texteditor-input').nth(1), 'SETP - ' + numero, {
        reemplazar: false
    });

    await page.waitForTimeout(3000);

    await page
        .locator('#ListagridDocumentos [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]')
        .first()
        .click();

    await page.waitForTimeout(4000);

    //Valor Impuesto 1
    let valorCampo = await page.locator('#txtDocumento_Detalle_VrImpuesto_1').first().innerText();
    let vlrParseado = valorCampo.replace(/\./g, '');
    let vlrImpuesto1 = parseInt(vlrParseado);

    //Valor Impuesto 2
    let valorCampo2 = await page.locator('#txtDocumento_Detalle_VrImpuesto2_1').first().innerText();
    let vlrParseado2 = valorCampo2.replace(/\./g, '');
    let vlrImpuesto2 = parseInt(vlrParseado2);

    await expect(
        parseInt(
            (await page.locator('#txtDocumento_ImpCon .dx-texteditor-input').first().inputValue()).replace(/\./g, '')
        )
    ).toEqual(vlrImpuesto1 + vlrImpuesto2);

    //Valor Iva
    let valorCampo3 = await page.locator('#txtDocumento_Detalle_VrIva_1').first().innerText();
    let vlrParseado3 = valorCampo3.replace(/\./g, '');
    let vlrImpuestoIva = parseInt(vlrParseado3);

    await expect(
        parseInt((await page.locator('#txtDocumento_Iva .dx-texteditor-input').first().inputValue()).replace(/\./g, ''))
    ).toEqual(vlrImpuestoIva);

    //Valor subtotal
    let valorCampo4 = await page.locator('#txtDocumento_Detalle_total_1').first().innerText();
    let vlrParseado4 = valorCampo4.replace(/\./g, '');
    let vlrSubTotal = parseInt(vlrParseado4);

    await expect(
        parseInt(
            (await page.locator('#txtDocumento_SubTotal .dx-texteditor-input').first().inputValue()).replace(/\./g, '')
        )
    ).toEqual(vlrSubTotal);

    await expect(
        parseInt(
            (await page.locator('#txtDocumento_Total .dx-texteditor-input').first().inputValue()).replace(/\./g, '')
        )
    ).toEqual(vlrSubTotal + vlrImpuesto1 + vlrImpuesto2 + vlrImpuestoIva);

    await page.locator('#TabsMenu .dx-icon.dx-icon-close').first().click();
    await page.waitForTimeout(3000);

    await page
        .locator('a')
        .filter({
            hasText: 'Movimientos'
        })
        .first()
        .click();

    await page
        .locator('span')
        .filter({
            hasText: 'DOCUMENTOS'
        })
        .first()
        .click();

    await page.locator('#filtros_Documento_NumeroDocumento .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#filtros_Documento_NumeroDocumento .dx-texteditor-input'), numero, {
        reemplazar: false
    });

    await page
        .locator('#PnlConsultaDocumentos span')
        .filter({
            hasText: 'Consultar'
        })
        .first()
        .click();

    await page.waitForTimeout(3000);
    await cerrarPestana(page);
    await cerrarSesion(page);
}
async function ejecutarPruebaValoresDocumentoVariosDetalles(page, config, ingresar) {
    await ingresar(page, config);

    await page
        .locator('a')
        .filter({
            hasText: 'Movimientos'
        })
        .first()
        .click();

    await page
        .locator('a')
        .filter({
            hasText: 'DOCUMENTOS'
        })
        .first()
        .click();

    await page.waitForTimeout(1500);
    await entrarIframe(page, iframeTab(page));
    await page.waitForTimeout(1500);
    await page.locator('#ListagridDocumentos .dx-icon.dx-icon-add').first().click();
    await page.locator('#Documento_Transaccion .dx-lookup-field').first().click();
    await page.waitForTimeout(3000);

    await escribir(page.locator('.dx-texteditor-input-container').nth(57).locator('.dx-texteditor-input'), '25', {
        reemplazar: false
    });

    await page.waitForTimeout(3000);

    await page
        .locator('div')
        .filter({
            hasText: '25 - VALIDACIÓN CAMPOS'
        })
        .nth(9)
        .click();

    await page.locator('#txtDocumento_Fecha_Vence .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtDocumento_Fecha_Vence .dx-texteditor-input'), config.fecha, {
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
    const documento = page.locator(
        '[data-ng-include^="\\\'/Views/Pages/Administrativo/Documentos/Documentos"] .form-control'
    );
    const numero = await documento.first().inputValue();
    await page.locator('#txtDocumento_Detalle_Producto_1 .dx-icon.dx-icon-search').first().click();

    await page
        .locator('#gridF4Productos td')
        .filter({
            hasText: '01'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);
    await page.keyboard.press('Enter');
    await page.locator('#txtDocumento_Detalle_Boton_1 .dx-icon.dx-icon-check').first().click();
    await page.waitForTimeout(2000);
    await page.locator('#txtDocumento_Detalle_Producto_2 .dx-icon.dx-icon-search').first().click();

    await page
        .locator('#gridF4Productos td')
        .filter({
            hasText: '03'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);
    await page.keyboard.press('Enter');
    await page.locator('#txtDocumento_Detalle_Boton_2 .dx-icon.dx-icon-check').first().click();
    await page.waitForTimeout(2000);
    await page.locator('#txtDocumento_Detalle_Producto_3 .dx-icon.dx-icon-search').first().click();

    await page
        .locator('#gridF4Productos td')
        .filter({
            hasText: '05'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);
    await page.keyboard.press('Enter');
    await page.locator('#txtDocumento_Detalle_Boton_3 .dx-icon.dx-icon-check').first().click();
    await page.waitForTimeout(2000);

    await page
        .locator('#BtnGuardarDocumento span')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.locator('#TabsMenu .dx-icon.dx-icon-close').first().click();

    await page
        .locator('a')
        .filter({
            hasText: 'Movimientos'
        })
        .first()
        .click();

    await page
        .locator('a')
        .filter({
            hasText: 'DOCUMENTOS'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);
    await page.locator('#filtros_Documento_NumeroDocumento .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#filtros_Documento_NumeroDocumento .dx-texteditor-input'), numero, {
        reemplazar: false
    });

    await page
        .locator('#PnlConsultaDocumentos span')
        .filter({
            hasText: 'Consultar'
        })
        .first()
        .click();

    await page.waitForTimeout(3000);

    await expect(
        page
            .locator('td')
            .filter({
                hasText: 'SETP - ' + numero
            })
            .first(),
        'no se encuentra el documento'
    ).toBeAttached();

    await page.waitForTimeout(3000);

    await escribir(page.locator('#ListagridDocumentos .dx-texteditor-input').nth(1), 'SETP - ' + numero, {
        reemplazar: false
    });

    await page.waitForTimeout(3000);

    await page
        .locator('#ListagridDocumentos [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]')
        .first()
        .click();

    await page.waitForTimeout(4000);

    let valorCampo;
    let vlrParseado;
    let vlrTotalDetalle;
    let vlrImpuesto1;
    let vlrImpuesto2;
    let vlrImpuestoIva;
    let sumImpuesto1 = 0;
    let sumImpuesto2 = 0;
    let sumSubTotal = 0;
    let sumIva = 0;

    for (let i = 1; i < 4; i++) {
        //Detalles
        //Valor subtotal
        valorCampo = await page
            .locator('#txtDocumento_Detalle_total_' + i)
            .first()
            .innerText();
        vlrParseado = valorCampo.replace(/\./g, '') || 0;
        vlrTotalDetalle = parseInt(vlrParseado);
        //Valor Impuesto 1
        valorCampo = await page
            .locator('#txtDocumento_Detalle_VrImpuesto_' + i)
            .first()
            .innerText();
        vlrParseado = valorCampo.replace(/\./g, '') || 0;
        vlrImpuesto1 = parseInt(vlrParseado);
        //Valor Impuesto 2
        valorCampo = await page
            .locator('#txtDocumento_Detalle_VrImpuesto2_' + i)
            .first()
            .innerText();
        vlrParseado = valorCampo.replace(/\./g, '') || 0;
        vlrImpuesto2 = parseInt(vlrParseado);
        //Valor Iva
        valorCampo = await page
            .locator('#txtDocumento_Detalle_VrIva_' + i)
            .first()
            .innerText();
        vlrParseado = valorCampo.replace(/\./g, '') || 0;
        vlrImpuestoIva = parseInt(vlrParseado);

        sumImpuesto1 += vlrImpuesto1;
        sumImpuesto2 += vlrImpuesto2;
        sumSubTotal += vlrTotalDetalle;
        sumIva += vlrImpuestoIva;
    }

    await expect(
        parseInt(
            (await page.locator('#txtDocumento_ImpCon .dx-texteditor-input').first().inputValue()).replace(/\./g, '')
        )
    ).toEqual(sumImpuesto1 + sumImpuesto2);

    await expect(
        parseInt((await page.locator('#txtDocumento_Iva .dx-texteditor-input').first().inputValue()).replace(/\./g, ''))
    ).toEqual(sumIva);

    await expect(
        parseInt(
            (await page.locator('#txtDocumento_SubTotal .dx-texteditor-input').first().inputValue()).replace(/\./g, '')
        )
    ).toEqual(sumSubTotal);

    await expect(
        parseInt(
            (await page.locator('#txtDocumento_Total .dx-texteditor-input').first().inputValue()).replace(/\./g, '')
        )
    ).toEqual(sumSubTotal + sumImpuesto1 + sumImpuesto2 + sumIva);

    await page.locator('#TabsMenu .dx-icon.dx-icon-close').first().click();
    await page.waitForTimeout(3000);

    await page
        .locator('a')
        .filter({
            hasText: 'Movimientos'
        })
        .first()
        .click();

    await page
        .locator('span')
        .filter({
            hasText: 'DOCUMENTOS'
        })
        .first()
        .click();

    await page.locator('#filtros_Documento_NumeroDocumento .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#filtros_Documento_NumeroDocumento .dx-texteditor-input'), numero, {
        reemplazar: false
    });

    await page
        .locator('#PnlConsultaDocumentos span')
        .filter({
            hasText: 'Consultar'
        })
        .first()
        .click();

    await page.waitForTimeout(3000);
    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba - Test Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiPosConfig.pagina);
    });

    test('Prueba Valores Documento 1 detalle - Test Happgi', async ({ page }) => {
        await ejecutarPruebaValoresDocumento1Detalle(page, testHappgiPosConfig, ingresarAplicacion);
    });

    test('Prueba Valores Documento varios detalles - Test Happgi', async ({ page }) => {
        await ejecutarPruebaValoresDocumentoVariosDetalles(page, testHappgiPosConfig, ingresarAplicacion);
    });
});

test.describe('Prueba - MiHappgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiPosConfig.pagina);
    });

    test('Prueba Valores Documento 1 detalle - MiHappgi', async ({ page }) => {
        await ejecutarPruebaValoresDocumento1Detalle(page, miHappgiPosConfig, ingresarAplicacionMiHappgi);
    });

    test('Prueba Valores Documento varios detalles - MiHappgi', async ({ page }) => {
        await ejecutarPruebaValoresDocumentoVariosDetalles(page, miHappgiPosConfig, ingresarAplicacionMiHappgi);
    });
});
