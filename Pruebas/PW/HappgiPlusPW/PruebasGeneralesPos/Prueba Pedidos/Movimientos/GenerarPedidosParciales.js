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
} from '../../../../../../Funciones/HelpersHappgiPW.js';
import { testHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

async function ejecutarPruebaPedidosParciales(page, config, ingresar) {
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

    await page
        .locator('div')
        .filter({
            hasText: '12 - PEDIDOS'
        })
        .nth(9)
        .click();

    await page.locator('#Documento_Tercero .dx-lookup-field').first().click();

    await page
        .locator('div')
        .filter({
            hasText: '222222222222 - FINAL CONSUMIDOR'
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

    await page.waitForTimeout(3000);
    await page.locator('#txtDocumento_Detalle_Producto_1 .dx-icon.dx-icon-search').first().click();

    await page
        .locator('#gridF4Productos td')
        .filter({
            hasText: '01'
        })
        .first()
        .dblclick();

    await escribir(page.locator('#txtDocumento_Detalle_Cantidad_cursor_1'), '10', {
        reemplazar: false
    });

    await page.locator('#txtDocumento_Detalle_Boton_1 .dx-icon.dx-icon-check').first().click();
    await page.locator('#txtDocumento_Detalle_Producto_2 .dx-icon.dx-icon-search').first().click();

    await page
        .locator('#gridF4Productos td')
        .filter({
            hasText: '02'
        })
        .first()
        .dblclick();

    await page.locator('#txtDocumento_Detalle_Boton_2 .dx-button-content').first().click();
    await page.locator('#txtDocumento_Detalle_Producto_3 .dx-icon.dx-icon-search').first().click();

    await page
        .locator('#gridF4Productos td')
        .filter({
            hasText: '03'
        })
        .first()
        .dblclick();

    await escribir(page.locator('#txtDocumento_Detalle_Cantidad_cursor_3'), '3', {
        reemplazar: false
    });

    await page.locator('#txtDocumento_Detalle_Boton_3 .dx-icon.dx-icon-check').first().click();
    await page.locator('#txtDocumento_Detalle_Producto_4 .dx-icon.dx-icon-search').first().click();

    await page
        .locator('#gridF4Productos td')
        .filter({
            hasText: '04'
        })
        .first()
        .dblclick();

    await escribir(page.locator('#txtDocumento_Detalle_Cantidad_cursor_4'), '40', {
        reemplazar: false
    });

    await page.locator('#txtDocumento_Detalle_Boton_4 .dx-icon.dx-icon-check').first().click();
    await page.locator('#txtDocumento_Detalle_Producto_5 .dx-icon.dx-icon-search').first().click();

    await page
        .locator('#gridF4Productos td')
        .filter({
            hasText: '05'
        })
        .first()
        .dblclick();

    await escribir(page.locator('#txtDocumento_Detalle_Cantidad_cursor_5'), '5', {
        reemplazar: false
    });

    await page.locator('#txtDocumento_Detalle_Boton_5 .dx-icon.dx-icon-check').first().click();
    await page.waitForTimeout(3000);
    const numeroPedido = await page
        .locator('[data-ng-include^="\\\'/Views/Pages/Administrativo/Documentos/Documentos"] .form-control')
        .first()
        .inputValue();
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

    await escribir(page.locator('#txtDocumento_Detalle_Cantidad_cursor_2'), '20', {
        reemplazar: false
    });

    await page.keyboard.press('Enter');
    await page.locator('#txtDocumento_Detalle_Boton_2 .dx-icon.dx-icon-check').first().click();
    await page.locator('#txtDocumento_Detalle_Cantidad_cursor_3').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtDocumento_Detalle_Cantidad_cursor_3'), '30', {
        reemplazar: false
    });

    await page.keyboard.press('Enter');
    await page.locator('#txtDocumento_Detalle_Boton_3 .dx-icon.dx-icon-check').first().click();
    await page.locator('#txtDocumento_Detalle_Cantidad_cursor_5').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtDocumento_Detalle_Cantidad_cursor_5'), '50', {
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

    await page.locator('#TabsMenu .dx-icon.dx-icon-close').first().click();
    await page.waitForTimeout(28000);
    await page.waitForTimeout(3000);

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

    await page.locator('#ListagridDocumentos .dx-icon.dx-icon-add').first().click();
    await page.locator('#Documento_Transaccion .dx-lookup-field').first().click();
    await page.waitForTimeout(3000);

    await page
        .locator('div')
        .filter({
            hasText: '01 - FACTURA DE VENTA ELECTRÓNICA'
        })
        .nth(9)
        .click();

    await page.locator('#txtDocumento_Fecha_Vence .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtDocumento_Fecha_Vence .dx-texteditor-input'), config.fecha, {
        reemplazar: false
    });

    await escribir(page.locator('#txtDocumento_Descuento .dx-texteditor-input'), '10', {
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
    var numeroDoc = await page
        .locator('[data-ng-include^="\\\'/Views/Pages/Administrativo/Documentos/Documentos"] .form-control')
        .first()
        .inputValue();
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
                hasText: 'SETP - ' + numeroDoc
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

    await escribir(
        page.locator('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input'),
        numeroPedido,
        {
            reemplazar: false
        }
    );

    await page.waitForTimeout(2000);

    await page
        .locator('div')
        .filter({
            hasText: numeroPedido + ' - ' + numeroPedido
        })
        .nth(9)
        .click();

    await page.locator('#Documento_Descargar_Pedido .dx-icon.dx-icon-download').first().click();

    await page
        .locator('button')
        .filter({
            hasText: 'Aceptar'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);
    await page.locator('#txtDocumento_Detalle_Cantidad_cursor_1').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtDocumento_Detalle_Cantidad_cursor_1'), '1', {
        reemplazar: false
    });

    await page.keyboard.press('Enter');
    await page.locator('#txtDocumento_Detalle_Boton_1 .dx-icon.dx-icon-check').first().click();
    await page.waitForTimeout(2000);
    await page.locator('#txtDocumento_Detalle_Cantidad_cursor_2').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtDocumento_Detalle_Cantidad_cursor_2'), '2', {
        reemplazar: false
    });

    await page.keyboard.press('Enter');
    await page.locator('#txtDocumento_Detalle_Boton_2 .dx-icon.dx-icon-check').first().click();
    await page.waitForTimeout(2000);
    await page.locator('#txtDocumento_Detalle_Cantidad_cursor_3').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtDocumento_Detalle_Cantidad_cursor_3'), '3', {
        reemplazar: false
    });

    await page.keyboard.press('Enter');
    await page.locator('#txtDocumento_Detalle_Boton_3 .dx-icon.dx-icon-check').first().click();
    await page.waitForTimeout(2000);
    await page.locator('#txtDocumento_Detalle_Cantidad_cursor_4').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtDocumento_Detalle_Cantidad_cursor_4'), '4', {
        reemplazar: false
    });

    await page.keyboard.press('Enter');
    await page.locator('#txtDocumento_Detalle_Boton_4 .dx-icon.dx-icon-check').first().click();
    await page.waitForTimeout(2000);
    await page.locator('#txtDocumento_Detalle_Cantidad_cursor_5').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtDocumento_Detalle_Cantidad_cursor_5'), '5', {
        reemplazar: false
    });

    await page.keyboard.press('Enter');
    await page.locator('#txtDocumento_Detalle_Boton_5 .dx-icon.dx-icon-check').first().click();
    await page.waitForTimeout(2000);

    await page
        .locator('#BtnGuardarDocumento div')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);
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
        .locator('a')
        .filter({
            hasText: 'DOCUMENTOS'
        })
        .first()
        .click();

    await page.locator('#ListagridDocumentos .dx-icon.dx-icon-add').first().click();
    await page.locator('#Documento_Transaccion .dx-lookup-field').first().click();
    await page.waitForTimeout(3000);

    await page
        .locator('div')
        .filter({
            hasText: '01 - FACTURA DE VENTA ELECTRÓNICA'
        })
        .nth(9)
        .click();

    await page.locator('#txtDocumento_Fecha_Vence .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtDocumento_Fecha_Vence .dx-texteditor-input'), config.fecha, {
        reemplazar: false
    });

    await escribir(page.locator('#txtDocumento_Descuento .dx-texteditor-input'), '10', {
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
    numeroDoc = await page
        .locator('[data-ng-include^="\\\'/Views/Pages/Administrativo/Documentos/Documentos"] .form-control')
        .first()
        .inputValue();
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
                hasText: 'SETP - ' + numeroDoc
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

    await escribir(
        page.locator('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input'),
        numeroPedido,
        {
            reemplazar: false
        }
    );

    await page.waitForTimeout(2000);

    await page
        .locator('div')
        .filter({
            hasText: numeroPedido + ' - ' + numeroPedido
        })
        .nth(9)
        .click();

    await page.locator('#Documento_Descargar_Pedido .dx-icon.dx-icon-download').first().click();

    await page
        .locator('button')
        .filter({
            hasText: 'Aceptar'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);
    await expect(page.locator('#txtDocumento_Detalle_Cantidad_cursor_1').first()).toHaveValue('9');
    await expect(page.locator('#txtDocumento_Detalle_Cantidad_cursor_2').first()).toHaveValue('18');
    await expect(page.locator('#txtDocumento_Detalle_Cantidad_cursor_3').first()).toHaveValue('27');
    await expect(page.locator('#txtDocumento_Detalle_Cantidad_cursor_4').first()).toHaveValue('36');
    await expect(page.locator('#txtDocumento_Detalle_Cantidad_cursor_5').first()).toHaveValue('45');
    await page.locator('#TabsMenu .dx-icon.dx-icon-close').first().click();
    await page.waitForTimeout(3000);
    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba - Test Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiPosConfig.pagina);
    });

    test('Prueba Pedidos Parciales - Test Happgi', async ({ page }) => {
        await ejecutarPruebaPedidosParciales(page, testHappgiPosConfig, ingresarAplicacion);
    });
});

test.describe('Prueba - MiHappgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiPosConfig.pagina);
    });

    test('Prueba Pedidos Parciales - MiHappgi', async ({ page }) => {
        await ejecutarPruebaPedidosParciales(page, miHappgiPosConfig, ingresarAplicacionMiHappgi);
    });
});
