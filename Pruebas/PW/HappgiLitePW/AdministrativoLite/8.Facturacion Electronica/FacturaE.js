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
    escribir,
    existe
} from '../../../../../Funciones/HelpersHappgiPW.js';
import { miHappgiAdminConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiLiteAdminConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

// La transacción 01H ya no existe en la empresa 8902: se usa la 01FE de pruebas
const FILTRO_TX = '01FE';
// En 8901 la 01FE se llama FACTURA DE VENTA ELECTRÓNICA (revisado en vivo el 14-dic-2026)
const TX_DOCUMENTO = '01FE - FACTURA DE VENTA ELECTRÓNICA';
const FILTRO_TERCERO = 'hgi';
const TERCERO = '811021438 - HGI S.A.S';
const PRODUCTO = '02';

async function ejecutarPrueba(page, config, ingresar) {
    await ingresar(page, config);
    await abrirMovimiento(page, 'DOCUMENTOS');
    await page.locator('#ListagridDocumentos .dx-icon.dx-icon-add').first().click();
    await page.locator('#Documento_Transaccion .dx-lookup-field').first().click();
    await page.waitForTimeout(3000);

    await filtrarPor(page, FILTRO_TX);
    await page.waitForTimeout(2000);
    await seleccionarOpcion(page, TX_DOCUMENTO);
    await page.locator('#Documento_Tercero .dx-lookup-field').first().click();

    await filtrarPor(page, FILTRO_TERCERO);
    await page.waitForTimeout(2000);
    await seleccionarOpcion(page, TERCERO);
    await page.locator('#txtDocumento_Fecha_Vence .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtDocumento_Fecha_Vence .dx-texteditor-input'), testHappgiLiteAdminConfig.fecha, {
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
    const numeroDocumento = await page.locator('#txtDocumento .dx-texteditor-input').first().inputValue();
    await expect(numeroDocumento, 'No se asignó número al documento').toBeTruthy();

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

    await page.waitForTimeout(2000);

    await escribir(page.locator('#ListagridDocumentosElectronicos .dx-texteditor-input'), numeroDocumento, {
        reemplazar: false
    });

    await page.waitForTimeout(2000);

    await expect(
        page
            .locator('#ListagridDocumentosElectronicos td')
            .filter({
                hasText: numeroDocumento
            })
            .first(),
        'no existe el documento'
    ).toBeAttached();

    await cerrarPestana(page);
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

    await escribir(page.locator('#ListagridDocumentos .dx-texteditor-input').nth(1), numeroDocumento, {
        reemplazar: false
    });

    await page.waitForTimeout(3000);

    await page
        .locator('#ListagridDocumentos [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]')
        .first()
        .click();

    await page.waitForTimeout(2000);

    await escribir(page.locator('#txtDocumento_Detalle_Producto_cursor_1'), PRODUCTO, {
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

    await page.waitForTimeout(2000);

    await escribir(page.locator('#ListagridDocumentosElectronicos .dx-texteditor-input'), numeroDocumento, {
        reemplazar: false
    });

    await page.waitForTimeout(2000);

    await page
        .locator('#ListagridDocumentosElectronicos td')
        .filter({
            hasText: numeroDocumento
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
        .locator('#BtnCargarDocumentosElectronicos span')
        .filter({
            hasText: 'Consultar'
        })
        .first()
        .click();

    await page.waitForTimeout(5000);

    await expect(
        page
            .locator('#ListagridDocumentosElectronicosEnviados td')
            .filter({
                hasText: numeroDocumento
            })
            .first(),
        'No se encontró el documento enviado'
    ).toBeAttached();

    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba FacturaE - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteAdminConfig.pagina);
    });

    test('Prueba Factura E Admin Happgi - Test HappgiLite', async ({ page }) => {
        await ejecutarPrueba(page, testHappgiLiteAdminConfig, ingresarAplicacion);
    });

    // fixture `Prueba FacturaE - MiHappgi`
    //     .page(miHappgiAdminConfig.pagina);

    // test('Prueba Factura E Admin Happgi - MiHappgi', async t => {
    //     await ejecutarPrueba(t, miHappgiAdminConfig, ingresarAplicacionMiHappgi);
    // });
});
