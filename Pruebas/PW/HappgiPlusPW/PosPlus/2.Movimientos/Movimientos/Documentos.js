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

async function ejecutarPruebaDocumentosTesterp(page, config, ingresar) {
    await ingresar(page, config);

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

    await escribir(page.locator('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input'), '9598', {
        reemplazar: false
    });

    await page.waitForTimeout(2000);

    await page
        .locator('div')
        .filter({
            hasText: '9598 - Prueba Aut Documentos'
        })
        .nth(9)
        .click();

    await page
        .locator('#BtnGuardarDocumento span')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.locator('#txtDocumento_Fecha_Vence .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');
    const today = new Date();
    const formattedDate = today.toISOString().split('T')[0]; // yyyy-mm-dd

    await escribir(page.locator('#txtDocumento_Fecha_Vence .dx-texteditor-input'), formattedDate, {
        reemplazar: false
    }); // yyyy-mm-dd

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
    const documento = page.locator('#txtDocumento');
    const numero = await documento.first().inputValue();

    await escribir(page.locator('#txtDocumento_Detalle_Producto_cursor_1'), '01QA', {
        reemplazar: false
    });

    await page.keyboard.press('Enter');
    await page.keyboard.press('Enter');

    await escribir(page.locator('#txtDocumento_Detalle_Cantidad_cursor_1'), '1', {
        reemplazar: false
    });

    await page.keyboard.press('Enter');
    await page.locator('#txtDocumento_Detalle_ValorUnitario_cursor_1').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtDocumento_Detalle_ValorUnitario_cursor_1'), '1000', {
        reemplazar: false
    });

    await page.locator('#txtDocumento_Detalle_Boton_1 .dx-icon.dx-icon-check').first().click();
    await page.waitForTimeout(3000);

    await expect(
        page.locator('#txtDocumento_Detalle_Boton_1 .dx-icon.dx-icon-check').first(),
        'Sigue en la primera línea'
    ).toBeHidden();

    await escribir(page.locator('#txtDocumento_Detalle_Producto_cursor_2'), '02', {
        reemplazar: false
    });

    await page.keyboard.press('Enter');
    await page.keyboard.press('Enter');

    await escribir(page.locator('#txtDocumento_Detalle_Cantidad_cursor_2'), '2', {
        reemplazar: false
    });

    await page.keyboard.press('Enter');
    await page.locator('#txtDocumento_Detalle_ValorUnitario_cursor_2').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtDocumento_Detalle_ValorUnitario_cursor_2'), '2000', {
        reemplazar: false
    });

    await page.locator('#txtDocumento_Detalle_Boton_2 .dx-icon.dx-icon-check').first().click();
    await page.waitForTimeout(3000);

    await expect(
        page.locator('#txtDocumento_Detalle_Boton_2 .dx-icon.dx-icon-check').first(),
        'Sigue en la segunda línea'
    ).toBeHidden();

    await escribir(page.locator('#txtDocumento_Detalle_Producto_cursor_3'), '03', {
        reemplazar: false
    });

    await page.keyboard.press('Enter');
    await page.keyboard.press('Enter');

    await escribir(page.locator('#txtDocumento_Detalle_Cantidad_cursor_3'), '3', {
        reemplazar: false
    });

    await page.keyboard.press('Enter');
    await page.locator('#txtDocumento_Detalle_ValorUnitario_cursor_3').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtDocumento_Detalle_ValorUnitario_cursor_3'), '3000', {
        reemplazar: false
    });

    await page.locator('#txtDocumento_Detalle_Boton_3 .dx-icon.dx-icon-check').first().click();
    await page.waitForTimeout(3000);

    await expect(
        page.locator('#txtDocumento_Detalle_Boton_3 .dx-icon.dx-icon-check').first(),
        'Sigue en la tercera línea'
    ).toBeHidden();

    await escribir(page.locator('#txtDocumento_Detalle_Producto_cursor_4'), '04', {
        reemplazar: false
    });

    await page.keyboard.press('Enter');
    await page.keyboard.press('Enter');

    await escribir(page.locator('#txtDocumento_Detalle_Cantidad_cursor_4'), '4', {
        reemplazar: false
    });

    await page.keyboard.press('Enter');
    await page.locator('#txtDocumento_Detalle_ValorUnitario_cursor_4').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtDocumento_Detalle_ValorUnitario_cursor_4'), '4000', {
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

    await page.locator('#TabsMenu .dx-icon.dx-icon-close').first().click();
    await page.waitForTimeout(3000);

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

    await page.locator('#ListagridDocumentos .dx-texteditor-input').nth(1).click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#ListagridDocumentos .dx-texteditor-input'), '9598', {
        reemplazar: false
    });

    await page.waitForTimeout(2000);

    await escribir(page.locator('#ListagridDocumentos .dx-texteditor-input').nth(1), numero, {
        reemplazar: false
    });

    await page.waitForTimeout(3000);

    await expect(
        page
            .locator('td')
            .filter({
                hasText: numero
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
    await page.locator('#txtDocumento_Detalle_Cantidad_cursor_1').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtDocumento_Detalle_Cantidad_cursor_1'), '2', {
        reemplazar: false
    });

    await page.keyboard.press('Enter');
    await page.locator('#txtDocumento_Detalle_Boton_1 .dx-icon.dx-icon-check').first().click();
    await page.waitForTimeout(4000);
    await page.locator('#txtDocumento_Detalle_Cantidad_cursor_2').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtDocumento_Detalle_Cantidad_cursor_2'), '3', {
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

    await page.locator('#TabsMenu .dx-icon.dx-icon-close').first().click();
    await page.waitForTimeout(3000);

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
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#ListagridDocumentos .dx-texteditor-input'), '9598', {
        reemplazar: false
    });

    await page.waitForTimeout(3000);

    await escribir(page.locator('#ListagridDocumentos .dx-texteditor-input').nth(1), numero, {
        reemplazar: false
    });

    await page.waitForTimeout(3000);

    await page
        .locator('#ListagridDocumentos [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]')
        .first()
        .click();

    await page.waitForTimeout(5000);
    await expect(page.locator('#txtDocumento_Detalle_Cantidad_cursor_1').first()).toHaveValue('2');
    await expect(page.locator('#txtDocumento_Detalle_Cantidad_cursor_2').first()).toHaveValue('3');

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

test.describe('Prueba - Test Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiPosConfig.pagina);
    });

    test('Prueba CRUD Documentos testerp - Test Happgi', async ({ page }) => {
        await ejecutarPruebaDocumentosTesterp(page, testHappgiPosConfig, ingresarAplicacion);
    });
});

test.describe('Prueba - MiHappgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiPosConfig.pagina);
    });

    test('Prueba CRUD Documentos testerp - MiHappgi', async ({ page }) => {
        await ejecutarPruebaDocumentosTesterp(page, miHappgiPosConfig, ingresarAplicacionMiHappgi);
    });
});
