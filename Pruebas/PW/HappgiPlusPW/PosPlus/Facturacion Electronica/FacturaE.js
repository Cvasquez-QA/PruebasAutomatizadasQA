import {
    test,
    expect,
    cerrarPestana,
    cerrarSesion,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    entrarIframe,
    iframeTab,
    escribir,
    existe
} from '../../../../../Funciones/HelpersHappgiPW.js';
import { testHappgiPosConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

async function ejecutarPruebaFacturaEPosErp(page, config, ingresar) {
    //Se ingresa al aplicativo
    await ingresar(page, config);

    //Se crea el documento sin detalle
    await page
        .locator('a')
        .filter({
            hasText: 'Movimiento'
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

    await escribir(page.locator('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input'), '01', {
        reemplazar: false
    });

    await page.waitForTimeout(2000);

    await page
        .locator('div')
        .filter({
            hasText: '01H - FACTURA DE VENTA ELECTRÓNICA'
        })
        .nth(9)
        .click();

    await page.locator('#txtDocumento').first().click();

    await escribir(page.locator('#txtDocumento'), config.docFacturaE, {
        reemplazar: false
    });

    await page.locator('#Documento_Tercero .dx-lookup-field').first().click();

    await escribir(page.locator('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input'), 'hgi', {
        reemplazar: false
    });

    await page.waitForTimeout(2000);

    await page
        .locator('[data-bind="dxControlsDescendantBindings: true"] div')
        .filter({
            hasText: '811021438 - HGI S.A.S - HGI S.A.S'
        })
        .nth(8)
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

    await page.waitForTimeout(3000);
    await page.locator('#TabsMenu .dx-icon.dx-icon-close').first().click();
    await page.waitForTimeout(3000);

    await page
        .locator('a')
        .filter({
            hasText: 'Facturación Electrónica'
        })
        .first()
        .click();

    await page
        .locator('span')
        .filter({
            hasText: 'FACTURA E'
        })
        .first()
        .click();

    await page.locator('#Documentos_Electronicos_Transaccion .dx-lookup-field').first().click();

    await escribir(page.locator('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input'), '01', {
        reemplazar: false
    });

    await page.waitForTimeout(2000);

    await page
        .locator('[data-bind="dxControlsDescendantBindings: true"] div')
        .filter({
            hasText: '01H - FACTURA DE VENTA ELECTRÓNICA'
        })
        .nth(8)
        .click();

    await page
        .locator('#DocumentosElectronicosConsultaController span')
        .filter({
            hasText: 'Cargar'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);

    await escribir(page.locator('#ListagridDocumentosElectronicos .dx-texteditor-input'), config.docFacturaE, {
        reemplazar: false
    });

    await page.waitForTimeout(2000);

    await expect(
        page
            .locator('#ListagridDocumentosElectronicos td')
            .filter({
                hasText: config.docFacturaE
            })
            .first(),
        'no existe el documento'
    ).toBeAttached();

    await cerrarPestana(page);

    //Se edita el documento agregandole el detalle

    await page
        .locator('a')
        .filter({
            hasText: 'Movimiento'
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

    await page.locator('#ListagridDocumentos .dx-texteditor-input').nth(1).click();

    await escribir(page.locator('#ListagridDocumentos .dx-texteditor-input').nth(1), config.docFacturaE, {
        reemplazar: false
    });

    await page.waitForTimeout(3000);

    await page
        .locator('#ListagridDocumentos [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]')
        .first()
        .click();

    await page.waitForTimeout(2000);

    await escribir(page.locator('#txtDocumento_Detalle_Producto_cursor_1'), '02', {
        reemplazar: false
    });

    await page.keyboard.press('Enter');
    await page.waitForTimeout(3000);

    await page
        .locator('#BtnGuardarDocumento div')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.locator('#TabsMenu .dx-icon.dx-icon-close').first().click();

    await page
        .locator('a')
        .filter({
            hasText: 'Facturación Electrónica'
        })
        .first()
        .click();

    await page
        .locator('span')
        .filter({
            hasText: 'FACTURA E'
        })
        .first()
        .click();

    await page.locator('#Documentos_Electronicos_Transaccion .dx-lookup-field').first().click();

    await escribir(page.locator('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input'), '01', {
        reemplazar: false
    });

    await page.waitForTimeout(2000);

    await page
        .locator('[data-bind="dxControlsDescendantBindings: true"] div')
        .filter({
            hasText: '01H - FACTURA DE VENTA ELECTRÓNICA'
        })
        .nth(8)
        .click();

    await page
        .locator('#DocumentosElectronicosConsultaController span')
        .filter({
            hasText: 'Cargar'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);

    await escribir(page.locator('#ListagridDocumentosElectronicos .dx-texteditor-input'), config.docFacturaE, {
        reemplazar: false
    });

    await page.waitForTimeout(2000);

    await page
        .locator('#ListagridDocumentosElectronicos td')
        .filter({
            hasText: config.docFacturaE
        })
        .first()
        .click();

    await page
        .locator('#BtnEnvioDian span')
        .filter({
            hasText: 'ENVIAR'
        })
        .first()
        .click();

    await page.waitForTimeout(5000);
    await page.locator('#tabs_documento_Consulta').first().click();

    await page
        .locator('#tabs_documento_electronico_content_Consulta span')
        .filter({
            hasText: 'Consultar'
        })
        .first()
        .click();

    await page.waitForTimeout(5000);
    await page.waitForTimeout(2000);

    await expect(
        page
            .locator('#ListagridDocumentosElectronicosEnviados td')
            .filter({
                hasText: config.docFacturaE
            })
            .first(),
        'No se encontró el documento enviado'
    ).toBeAttached();

    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba - Test Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiPosConfig.pagina);
    });

    test('Prueba Factura E POS ERP - Test Happgi', async ({ page }) => {
        await ejecutarPruebaFacturaEPosErp(page, testHappgiPosConfig, ingresarAplicacion);
    });
});

test.describe('Prueba - MiHappgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiPosConfig.pagina);
    });

    test('Prueba Factura E POS ERP - MiHappgi', async ({ page }) => {
        await ejecutarPruebaFacturaEPosErp(page, miHappgiPosConfig, ingresarAplicacionMiHappgi);
    });
});
