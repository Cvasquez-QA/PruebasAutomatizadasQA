import { test, expect } from '@playwright/test';
import { cerrarSesion360, elegirEnLookup360, escribir, existe, ingresarAplicacion } from '../../Funciones/HelpersHgi360PW.js';
import { eliminarDocumentoActual360, nuevoDocumento360 } from '../../Funciones/HelpersDocumentos360PW.js';
import { testPosWebConfig, testHappgiPosConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Documento de la TX 60 (nota): sin Notas DIAN Guardar valida; con "4 - Otro" sale la Validación Tercero.
 * Si se cancela esa validación (documento sin guardar) y se intenta grabar una línea, el ERP debe avisar con un
 * mensaje y no con un error genérico ("Referencia a objeto no establecida...").
 */
async function ejecutarPrueba360(page, config) {
    const aviso = page.locator('.swal2-popup, .erp-toast, .erp-form-error__text').filter({ visible: true });
    const confirmar = page.locator('button.swal2-confirm').filter({ visible: true });
    await ingresarAplicacion(page, config);
    await nuevoDocumento360(page, '60', /^\s*0?60 -/);
    await page.locator('#BtnGuardarDocumento_btn').filter({ visible: true }).click();
    await expect(aviso.first(), 'Guardar sin Notas DIAN no mostró ninguna validación').toBeAttached({ timeout: 10000 });
    if (await existe(confirmar, 3000)) {
        await confirmar.click();
    }
    const validacionTercero = page.locator('.modal, [role="dialog"], .dx-overlay-content')
        .filter({ visible: true }).filter({ hasText: /Validaci[oó]n tercero/i });
    if (await existe(validacionTercero, 3000)) {
        await validacionTercero.locator('button').filter({ hasText: /Cancelar/i }).first().click();
        await page.waitForTimeout(1500);
    }
    await page.locator('#tabs_documento_Ubicacion').click();
    await elegirEnLookup360(page, '#Documento_NotasDIAN', '4 - Otro');
    await page.locator('#BtnGuardarDocumento_btn').filter({ visible: true }).click();
    await expect(
        page.locator('#Documento_ModalValidacionDIAN').filter({ visible: true }).filter({ hasText: 'Validación Tercero' }),
        'No está saliendo el control del tercero'
    ).toBeAttached({ timeout: 10000 });
    await page.locator('#Documento_ModalValidacionDIAN_BtnCancelar_btn, #Documento_ModalValidacionDIAN_BtnCancelar')
        .filter({ visible: true }).first().click();
    await page.waitForTimeout(1500);

    const producto = page.locator('#txtDocumento_Detalle_Producto_cursor_1');
    if (!await producto.isVisible()) {
        await page.locator('[id^="tabs_documento_"]').filter({ hasText: /Detalle|Documento/i }).first().click();
        await page.waitForTimeout(1000);
    }
    let texto = '';
    if (await producto.isVisible() && !(await producto.getAttribute('disabled'))) {
        await escribir(producto, '010203');
        await page.keyboard.press('Enter');
        await page.waitForTimeout(1500);
        await escribir(page.locator('#txtDocumento_Detalle_ValorUnitario_cursor_1'), '100');
        await page.locator('#txtDocumento_Detalle_Boton_1 .dx-icon-save').click();
        await expect(aviso.first(), 'Grabar la línea de un documento sin guardar no mostró ningún mensaje')
            .toBeAttached({ timeout: 10000 });
        texto = (await aviso.first().innerText()).replace(/\s+/g, ' ').trim();
    }
    if (await existe(confirmar, 3000)) {
        await confirmar.click();
    }
    const numeroDoc = await page.locator('#txtDocumento .dx-texteditor-input').inputValue();
    if (numeroDoc) {
        await eliminarDocumentoActual360(page);
    }
    expect(texto).not.toMatch(/Referencia a objeto no establecida/i);
    await cerrarSesion360(page);
}

test.describe('Prueba INC071 mensaje doc sin guardar POS - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPosWebConfig.pagina);
    });

    test('Prueba INC071 mensaje doc sin guardar POS - Test Hgi360', async ({ page }) => {
        await ejecutarPrueba360(page, testPosWebConfig);
    });
});

test.describe.skip('Prueba INC071 mensaje doc sin guardar Happgi POS', () => {
    test('Prueba INC071 mensaje doc sin guardar Happgi POS', async ({ page }) => {
        await page.goto(testHappgiPosConfig.pagina);
        // Pendiente: migrar con HelpersHappgiPW cuando exista.
    });
});