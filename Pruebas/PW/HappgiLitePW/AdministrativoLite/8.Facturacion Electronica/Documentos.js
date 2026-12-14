import {
    test,
    expect,
    abrirMenuHappgi,
    abrirMovimiento,
    cerrarPestana,
    cerrarSesion,
    filtrarPor,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    seleccionarOpcion,
    escribir
} from '../../../../../Funciones/HelpersHappgiPW.js';
import { miHappgiAdminConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiLiteAdminConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

const FILTRO_TX = '01FE';
// En 8901 la 01FE se llama FACTURA DE VENTA ELECTRÓNICA (revisado en vivo el 14-dic-2026)
const TX_DOCUMENTO = '01FE - FACTURA DE VENTA ELECTRÓNICA';
const PRODUCTO = '01';
const CANTIDAD = '1';
const VALOR_UNITARIO = '1000';

async function ejecutarPrueba(page, config, ingresar) {
    await ingresar(page, config);
    await abrirMovimiento(page, 'DOCUMENTOS');
    await page.locator('#ListagridDocumentos .dx-icon.dx-icon-add').first().click();
    await page.locator('#Documento_Transaccion .dx-lookup-field').first().click();
    await page.waitForTimeout(3000);

    await filtrarPor(page, FILTRO_TX);
    await page.waitForTimeout(2000);
    await seleccionarOpcion(page, TX_DOCUMENTO);

    await page
        .locator('#BtnGuardarDocumento span')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);

    const documento = await page.locator('#txtDocumento .dx-texteditor-input');
    const numero = await documento.value;

    await escribir(page.locator('#txtDocumento_Detalle_Producto_cursor_1'), PRODUCTO, {
        reemplazar: false
    });

    await page.keyboard.press('Enter');
    await page.locator('#txtDocumento_Detalle_Cantidad_cursor_1').first().dblclick();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtDocumento_Detalle_Cantidad_cursor_1'), CANTIDAD, {
        reemplazar: false
    });

    await page.keyboard.press('Enter');
    await page.locator('#txtDocumento_Detalle_ValorUnitario_cursor_1').first().dblclick();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtDocumento_Detalle_ValorUnitario_cursor_1'), VALOR_UNITARIO, {
        reemplazar: false
    });

    await page.locator('#txtDocumento_Detalle_Boton_1 .dx-icon.dx-icon-check').first().click();
    await page.waitForTimeout(3000);

    await cerrarPestana(page);
    await abrirMenuHappgi(page, 'Facturación Electrónica', 'Facturador');
    await page.locator('#Documentos_Electronicos_Transaccion .dx-lookup-field').first().click();

    await filtrarPor(page, FILTRO_TX);
    await page.waitForTimeout(2000);
    await seleccionarOpcion(page, TX_DOCUMENTO);

    await page
        .locator('#BtnConsultarDocumentosElectronicos span')
        .filter({
            hasText: 'Cargar'
        })
        .first()
        .click();

    await page.waitForTimeout(3000);
    await page.locator('.dx-texteditor-input').nth(1).click();

    await escribir(page.locator('.dx-texteditor-input').nth(1), numero, {
        reemplazar: false
    });

    await page.waitForTimeout(1500);
    await page.locator('.dx-checkbox-container .dx-checkbox-icon').first().click();

    await page
        .locator('#BtnEnvioDian span')
        .filter({
            hasText: 'ENVIAR'
        })
        .first()
        .click();

    await page.waitForTimeout(13000);
    await page.locator('.dx-texteditor-input').nth(7).click();

    await escribir(page.locator('.dx-texteditor-input').nth(7), numero, {
        reemplazar: false
    });

    await expect(
        page.locator('.dx-button-mode-contained.icon-file-pdf').first(),
        'No se envio el documento'
    ).toBeAttached();

    await expect(
        page
            .locator('td')
            .filter({
                hasText: 'Validado DIAN'
            })
            .first(),
        'No quedó validado DIAN'
    ).toBeAttached();

    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba Documentos - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteAdminConfig.pagina);
    });

    test('Prueba Documentos testhappgilite admin - Test HappgiLite', async ({ page }) => {
        await ejecutarPrueba(page, testHappgiLiteAdminConfig, ingresarAplicacion);
    });

    // fixture `Prueba Documentos - MiHappgi`
    //     .page(miHappgiAdminConfig.pagina);

    // test('Prueba Documentos testhappgilite admin - MiHappgi', async t => {
    //     await ejecutarPrueba(t, miHappgiAdminConfig, ingresarAplicacionMiHappgi);
    // });
});
