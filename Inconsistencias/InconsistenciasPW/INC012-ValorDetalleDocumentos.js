import { test, expect } from '@playwright/test';
import { cerrarSesion360, ingresarAplicacion, escribir, existe } from '../../Funciones/HelpersHgi360PW.js';
import {
    eliminarDocumentoActual360,
    elegirTerceroDocumento,
    esperarLineasDocumento,
    escribirProductoDocumento,
    guardarDocumento360,
    nuevoDocumento360,
    numeroDesdeTexto
} from '../../Funciones/HelpersDocumentos360PW.js';
import { testPosWebConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * INC12 - Al cambiar el producto en la línea de captura antes de grabarla, la línea debe quedar con la
 * descripción y el valor unitario del producto nuevo (test.hgi360.com, POS > Movimientos > Documentos).
 * Pedido 07QA: línea 1 con 010203; línea 2 se escribe 03 y se cambia a 010203. Las dos líneas deben ser iguales.
 * El pedido se elimina al final.
 */

const PRODUCTO = '010203';

test.describe('Inconsistencias Erp Web', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPosWebConfig.pagina);
    });

    test('INC12-ValorDetalleDocumentos', async ({ page }) => {
        const cantidadCaptura = page.locator('#txtDocumento_Detalle_Cantidad_cursor_1').filter({ visible: true });
        const valorCaptura = page.locator('#txtDocumento_Detalle_ValorUnitario_cursor_1').filter({ visible: true });

        await ingresarAplicacion(page, testPosWebConfig);
        await nuevoDocumento360(page, '07QA', '07QA');
        await elegirTerceroDocumento(page, '811021438');
        await guardarDocumento360(page);

        try {
            // El pedido 07QA no admite el mismo producto en dos líneas ("Ya existe un registro con el código
            // ingresado"): el valor de referencia se toma de la captura con 010203 antes de cambiar de producto.
            await escribirProductoDocumento(page, PRODUCTO);
            const valorReferencia = numeroDesdeTexto(await valorCaptura.inputValue());
            await escribirProductoDocumento(page, '03');
            await escribir(cantidadCaptura, '1');
            await escribirProductoDocumento(page, PRODUCTO);
            // Al cambiar el producto la línea vuelve a dejar la cantidad en 0 (sin cantidad sale "Cantidad Inexistente")
            await page.waitForTimeout(1500);
            await cantidadCaptura.click();
            await page.keyboard.press('Control+A');
            await page.keyboard.press('Backspace');
            await escribir(cantidadCaptura, '1', { reemplazar: false });
            await page.keyboard.press('Tab');
            await page.waitForTimeout(1000);
            const cantidad = await cantidadCaptura.inputValue();
            await page.locator('#txtDocumento_Detalle_Boton_1 .dx-icon-save').click();
            const error = page.locator('.erp-toast[data-type="error"], .erp-toast[data-type="warning"]').filter({ visible: true });
            if (await existe(error, 3000)) {
                expect(false, `No se grabó la línea (cantidad en captura: ${cantidad}): ${(await error.innerText()).replace(/\s+/g, ' ').trim()}`).toBeTruthy();
            }
            const lineas = await esperarLineasDocumento(page, 1, 'No se grabó la línea');
            expect(lineas[0].producto, 'La línea no quedó con el producto cambiado').toBe(PRODUCTO);
            expect(lineas[0].num['valor unitario'],
                `La línea no quedó con el valor unitario del producto ${PRODUCTO} (${valorReferencia})`).toBe(valorReferencia);
        } finally {
            await eliminarDocumentoActual360(page);
        }

        const confirmar = page.locator('button.swal2-confirm').filter({ visible: true });
        if (await existe(confirmar, 3000)) {
            await confirmar.click();
        }
        await cerrarSesion360(page);
    });
});
