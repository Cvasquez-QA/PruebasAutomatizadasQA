import {
    test,
    expect,
    abrirMovimiento,
    cerrarSesion,
    filtrarPor,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    seleccionarOpcion,
    cerrarPestana,
    escribir
} from '../../../../../../Funciones/HelpersHappgiPW.js';
import { miHappgiAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiLiteAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

const TX_PEDIDOS = '12 - PEDIDOS';
const TERCERO = '222222222222 - CONSUMIDOR';
const PRODUCTO_01 = '01';
const PRODUCTO_02 = '02';
const PRODUCTO_03 = '03';
const PRODUCTO_04 = '04';
const PRODUCTO_05 = '05';
const CANTIDAD_1 = '10';
const CANTIDAD_3 = '3';
const CANTIDAD_4 = '40';
const CANTIDAD_5 = '5';
const CANTIDAD_2_EDIT = '20';
const CANTIDAD_3_EDIT = '30';
const CANTIDAD_5_EDIT = '50';
const TX_FACTURA = '01 - FACTURA DE VENTA ELECTRÓNICA';
const DESCUENTO = '10';
const PREFIJO_SETP = 'SETP - ';

async function ejecutarPrueba(page, config, ingresar) {
    await ingresar(page, config);
    await abrirMovimiento(page, 'DOCUMENTOS');
    await page.locator('#ListagridDocumentos .dx-icon.dx-icon-add').first().click();
    await page.locator('#Documento_Transaccion .dx-lookup-field').first().click();
    await page.waitForTimeout(3000);
    await seleccionarOpcion(page, TX_PEDIDOS);
    await page.locator('#Documento_Tercero .dx-lookup-field').first().click();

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
    await page.locator('#txtDocumento_Detalle_Producto_1 .dx-icon.dx-icon-search').first().click();

    await page
        .locator('#gridF4Productos td')
        .filter({
            hasText: PRODUCTO_01
        })
        .first()
        .dblclick();

    await escribir(page.locator('#txtDocumento_Detalle_Cantidad_cursor_1'), CANTIDAD_1, {
        reemplazar: false
    });

    await page.locator('#txtDocumento_Detalle_Boton_1 .dx-icon.dx-icon-check').first().click();
    await page.locator('#txtDocumento_Detalle_Producto_2 .dx-icon.dx-icon-search').first().click();

    await page
        .locator('#gridF4Productos td')
        .filter({
            hasText: PRODUCTO_02
        })
        .first()
        .dblclick();

    await page.locator('#txtDocumento_Detalle_Boton_2 .dx-button-content').first().click();
    await page.locator('#txtDocumento_Detalle_Producto_3 .dx-icon.dx-icon-search').first().click();

    await page
        .locator('#gridF4Productos td')
        .filter({
            hasText: PRODUCTO_03
        })
        .first()
        .dblclick();

    await escribir(page.locator('#txtDocumento_Detalle_Cantidad_cursor_3'), CANTIDAD_3, {
        reemplazar: false
    });

    await page.locator('#txtDocumento_Detalle_Boton_3 .dx-icon.dx-icon-check').first().click();
    await page.locator('#txtDocumento_Detalle_Producto_4 .dx-icon.dx-icon-search').first().click();

    await page
        .locator('#gridF4Productos td')
        .filter({
            hasText: PRODUCTO_04
        })
        .first()
        .dblclick();

    await escribir(page.locator('#txtDocumento_Detalle_Cantidad_cursor_4'), CANTIDAD_4, {
        reemplazar: false
    });

    await page.locator('#txtDocumento_Detalle_Boton_4 .dx-icon.dx-icon-check').first().click();
    await page.locator('#txtDocumento_Detalle_Producto_5 .dx-icon.dx-icon-search').first().click();

    await page
        .locator('#gridF4Productos td')
        .filter({
            hasText: PRODUCTO_05
        })
        .first()
        .dblclick();

    await escribir(page.locator('#txtDocumento_Detalle_Cantidad_cursor_5'), CANTIDAD_5, {
        reemplazar: false
    });

    await page.locator('#txtDocumento_Detalle_Boton_5 .dx-icon.dx-icon-check').first().click();
    await page.waitForTimeout(3000);
    const numeroPedido = await page
        .locator('[data-ng-include^="\\\'/Views/Pages/Administrativo/Documentos/Documentos"] .form-control')
        .first()
        .inputValue();
    //Se valida si ya se creó el pedido

    await cerrarPestana(page);
    await abrirMovimiento(page, 'DOCUMENTOS');
    await page.locator('#filtros_Documento_NumeroDocumento .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#filtros_Documento_NumeroDocumento .dx-texteditor-input'), numeroPedido, {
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
                hasText: numeroPedido
            })
            .first(),
        'no se encuentra el pedido'
    ).toBeAttached();

    await page
        .locator('#ListagridDocumentos [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]')
        .first()
        .click();

    await page.waitForTimeout(4000);
    await page.locator('#txtDocumento_Detalle_Cantidad_cursor_2').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtDocumento_Detalle_Cantidad_cursor_2'), CANTIDAD_2_EDIT, {
        reemplazar: false
    });

    await page.keyboard.press('Enter');
    await page.locator('#txtDocumento_Detalle_Boton_2 .dx-icon.dx-icon-check').first().click();
    await page.locator('#txtDocumento_Detalle_Cantidad_cursor_3').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtDocumento_Detalle_Cantidad_cursor_3'), CANTIDAD_3_EDIT, {
        reemplazar: false
    });

    await page.keyboard.press('Enter');
    await page.locator('#txtDocumento_Detalle_Boton_3 .dx-icon.dx-icon-check').first().click();
    await page.locator('#txtDocumento_Detalle_Cantidad_cursor_5').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtDocumento_Detalle_Cantidad_cursor_5'), CANTIDAD_5_EDIT, {
        reemplazar: false
    });

    await page.keyboard.press('Enter');
    await page.locator('#txtDocumento_Detalle_Boton_5 .dx-icon.dx-icon-check').first().click();

    await page
        .locator('#BtnGuardarDocumento div')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(28000);
    await page.waitForTimeout(3000);
    //------------------------------
    //Se crea el documento donde se van a cargar los pedidos

    //Se ingresa a documentos

    await cerrarPestana(page);
    await abrirMovimiento(page, 'DOCUMENTOS');

    //Se adiciona un documento
    await page.locator('#ListagridDocumentos .dx-icon.dx-icon-add').first().click();

    await page.locator('#Documento_Transaccion .dx-lookup-field').first().click();
    await page.waitForTimeout(3000);
    await seleccionarOpcion(page, TX_FACTURA);
    await page.locator('#txtDocumento_Fecha_Vence .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtDocumento_Fecha_Vence .dx-texteditor-input'), testHappgiLiteAdminConfig.fecha, {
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
    const numeroDoc = await page
        .locator('[data-ng-include^="\\\'/Views/Pages/Administrativo/Documentos/Documentos"] .form-control')
        .first()
        .inputValue();
    //Se valida si ya se creó el documento

    await cerrarPestana(page);
    await abrirMovimiento(page, 'DOCUMENTOS');
    await page.locator('#filtros_Documento_NumeroDocumento .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#filtros_Documento_NumeroDocumento .dx-texteditor-input'), numeroDoc, {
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
                hasText: PREFIJO_SETP + numeroDoc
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
    await page.locator('#Documento_Pedido .dx-lookup-field').first().click();

    await filtrarPor(page, numeroPedido);
    await page.waitForTimeout(2000);
    await seleccionarOpcion(page, numeroPedido + ' - ' + numeroPedido);
    await page.locator('#Documento_Descargar_Pedido .dx-icon.dx-icon-download').first().click();

    await page
        .locator('button')
        .filter({
            hasText: 'Aceptar'
        })
        .nth(1)
        .click();

    await page.waitForTimeout(2000);

    await page
        .locator('#BtnGuardarDocumento div')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);
    await page.waitForTimeout(3000);
    /*
    //Se elimina el documento
        
    await cerrarPestana(t);
    await abrirMovimiento(t, 'DOCUMENTOS');
    await t
        .click('#filtros_Documento_NumeroDocumento .dx-texteditor-input')
        .pressKey('ctrl+a')
        .pressKey('backspace')
        .typeText('#filtros_Documento_NumeroDocumento .dx-texteditor-input',numero)
        .click(Selector('#PnlConsultaDocumentos span').withText('Consultar'))
        .wait(3000)
        .click('#ListagridDocumentos [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]')  
        .wait(3000)  
        .click(Selector('#BtnEliminarDocumento div').withText('Eliminar'))
        .click(Selector('button').withText('Aceptar').nth(1))
        .wait(2000)
        */
    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba Pedidos - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteAdminConfig.pagina);
    });

    test('Prueba Pedidos - Test HappgiLite', async ({ page }) => {
        await ejecutarPrueba(page, testHappgiLiteAdminConfig, ingresarAplicacion);
    });

    // fixture `Prueba Pedidos - MiHappgi`
    //     .page(miHappgiAdminConfig.pagina);

    // test('Prueba Pedidos - MiHappgi', async t => {
    //     await ejecutarPrueba(t, miHappgiAdminConfig, ingresarAplicacionMiHappgi);
    // });
});
