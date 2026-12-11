import { test, expect } from '@playwright/test';
import {
    abrirMovimientos360,
    cerrarPestana360,
    cerrarSesion360,
    filtrarPor,
    ingresarAplicacion,
    seleccionarOpcion,
    parseValorNumerico,
    escribir
} from '../../../../Funciones/HelpersHgi360PW.js';
import { testAdminConfig, hgiAdminConfig } from '../../../../ParametrosPruebas/ParametrosPruebas.js';

const TX_DOCUMENTO = '01FE';
const DESCUENTO = '10';
const PRODUCTO_1 = '01';
const TERCERO = '811021438';

async function ejecutarPruebaDocumentos(page, config, ingresar) {
    await ingresar(page, config);
    await abrirMovimientos360(page, 'Documentos');
    await page.waitForTimeout(2000);
    await page.locator('#ListagridDocumentos .dx-icon.dx-icon-add').first().click();
    await page.locator('#Documento_Transaccion .dx-lookup-field').first().click();
    await filtrarPor(page, TX_DOCUMENTO);
    await seleccionarOpcion(page, TX_DOCUMENTO);
    await page.locator('#Documento_Tercero .dx-lookup-field').first().click();
    await filtrarPor(page, TERCERO);
    await page.waitForTimeout(2000);
    await seleccionarOpcion(page, TERCERO);
    await page.locator('#BtnGuardarDocumento .dx-icon.dx-icon-save').first().click();
    await page.waitForTimeout(3000);
    await escribir(page.locator('#txtDocumento_Detalle_Producto_cursor_1'), PRODUCTO_1, { reemplazar: false });
    await page.keyboard.press('Enter');
    await page.locator('#txtDocumento_Detalle_Cantidad_cursor_1').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');
    await escribir(page.locator('#txtDocumento_Detalle_Cantidad_cursor_1'), '1', { reemplazar: false });
    await page.locator('#txtDocumento_Detalle_ValorUnitario_cursor_1').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');
    await escribir(page.locator('#txtDocumento_Detalle_ValorUnitario_cursor_1'), '1000', { reemplazar: false });
    await page.locator('#txtDocumento_Detalle_Boton_1 .dx-icon.dx-icon-check').first().click();
    await page.waitForTimeout(4000);
    await page.locator('[class^="dx-button-mode-contained dx-link dx-link-delete dx"]').first().click();
    await page.locator('button').filter({ hasText: 'Aceptar' }).first().click();
    //Se vuelve a insertar el detalle
    await escribir(page.locator('#txtDocumento_Detalle_Producto_cursor_1'), PRODUCTO_1, { reemplazar: false });
    await page.keyboard.press('Enter');
    await page.locator('#txtDocumento_Detalle_Cantidad_cursor_1').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');
    await escribir(page.locator('#txtDocumento_Detalle_Cantidad_cursor_1'), '1', { reemplazar: false });
    await page.locator('#txtDocumento_Detalle_ValorUnitario_cursor_1').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');
    await escribir(page.locator('#txtDocumento_Detalle_ValorUnitario_cursor_1'), '1000', { reemplazar: false });
    await page.locator('#txtDocumento_Detalle_Boton_1 .dx-icon.dx-icon-check').first().click();
    await page.waitForTimeout(4000);
    const valorDocumento = await parseValorNumerico(page, '#txtDocumento_Total .dx-texteditor-input');

    await page.locator('#BtnGuardarDocumento .dx-icon.dx-icon-save').first().click();
    await page.waitForTimeout(7000);

    const numeroDocumento = await page.locator('#txtDocumento .dx-texteditor-input').first().inputValue();
    
        await cerrarPestana360(page);
        await abrirMovimientos360(page, 'Documentos');
        await page.locator('#ListagridDocumentos .dx-icon.dx-icon-add').first().click();
        await page.locator('#Documento_Transaccion .dx-lookup-field').first().click();
        await filtrarPor(page, TX_DOCUMENTO);
        await page.waitForTimeout(2000);
        await page.locator('.dx-item.dx-list-item div').filter({ hasText: TX_DOCUMENTO }).first().click();
        await page.locator('#txtDocumento .dx-texteditor-input').first().dblclick();
        await page.keyboard.press('Control+A');
        await page.keyboard.press('Backspace');
        await escribir(page.locator('#txtDocumento .dx-texteditor-input'), numeroDocumento, { reemplazar: false });
        await page.keyboard.press('Enter');
        await page.waitForTimeout(2000);
    
        const button = page.locator('#BtnImprimirDocumento');
        const ariaDisabledValue = await button.first().getAttribute('aria-disabled');
        if (page.locator('#frmDocumento label').filter({ hasText: 'No recibido' })) {
            expect(ariaDisabledValue, 'El botón imprimir está  habilitado sin el documento haber sido enviado a la DIAN').toEqual('true');
        }

        await page.waitForTimeout(3000);
        await page.locator('[class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').first().click();
        await page.locator('#txtDocumento_Detalle_Cantidad_cursor_1').first().click();
        await page.keyboard.press('Control+A');
        await page.keyboard.press('Backspace');
        await escribir(page.locator('#txtDocumento_Detalle_Cantidad_cursor_1'), '2', { reemplazar: false });
        await page.keyboard.press('Enter');
        await page.locator('#txtDocumento_Detalle_Boton_1 .dx-icon.dx-icon-check').first().click();
        await page.waitForTimeout(4000);
        await page.locator('#BtnGuardarDocumento div').filter({ hasText: 'Guardar' }).first().click();
        await page.waitForTimeout(3000);
            const valorDocumento_2 = await parseValorNumerico(page, '#txtDocumento_Total .dx-texteditor-input');

    
        await cerrarPestana360(page);
        await abrirMovimientos360(page, 'Documentos');
        await page.locator('#ListagridDocumentos .dx-icon.dx-icon-add').first().click();
        await page.locator('#Documento_Transaccion .dx-lookup-field').first().click();
        await filtrarPor(page, TX_DOCUMENTO);
        await page.waitForTimeout(2000);
        await page.locator('.dx-item.dx-list-item div').filter({ hasText: TX_DOCUMENTO }).first().click();
        await page.locator('#txtDocumento .dx-texteditor-input').first().dblclick();
        await page.keyboard.press('Control+A');
        await page.keyboard.press('Backspace');
        await escribir(page.locator('#txtDocumento .dx-texteditor-input'), numeroDocumento, { reemplazar: false });
        await page.keyboard.press('Enter');
        await page.waitForTimeout(2000);
        expect(valorDocumento_2, 'El valor del documento no es el esperado').not.toEqual(valorDocumento);
        await page.locator('#BtnEliminarDocumento div').filter({ hasText: 'Eliminar' }).first().click();
        await page.locator('button').filter({ hasText: 'Aceptar' }).first().click();
        await page.waitForTimeout(2000);
        await cerrarPestana360(page);
        await cerrarSesion360(page);
}


test.describe('Prueba Documentos - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('Prueba Documentos Test Hgi360 admin - Test Hgi360', async ({ page }) => {
        await ejecutarPruebaDocumentos(page, testAdminConfig, ingresarAplicacion);
    });
});

test.describe('Prueba Documentos - Hgi360 Admin', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(hgiAdminConfig.pagina);
    });

    test('Prueba Documentos admin - Hgi360 Admin', async ({ page }) => {
        await ejecutarPruebaDocumentos(page, hgiAdminConfig, ingresarAplicacion);
    });
});
