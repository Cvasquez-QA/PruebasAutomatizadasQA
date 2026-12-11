import { test, expect } from '@playwright/test';
import { cerrarSesion360, existe, ingresarAplicacion } from '../../Funciones/HelpersHgi360PW.js';
import {
    eliminarDocumentoActual360,
    escribirProductoDocumento,
    guardarDocumento360,
    nuevoDocumento360
} from '../../Funciones/HelpersDocumentos360PW.js';
import { testAdminConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * INC122 - Búsqueda por código/barra en el detalle del documento (test.hgi360.com, Admin > Movimientos > Documentos).
 * Al digitar 11001990801 en Producto, el ERP debe cargar el producto 010203 con el Lote 990801.
 * El documento se elimina al final.
 */

const CODIGO_BUSQUEDA = '11001990801';
const PRODUCTO = '010203';
const LOTE = '990801';
const TX = ['INC122', /^\s*INC122 -/i];

test.describe('INC122 Producto y lote por codigo - Test Hgi360 Admin', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('INC122 Producto y lote por codigo - Test Hgi360 Admin', async ({ page }) => {
        const productoCaptura = page.locator('#txtDocumento_Detalle_Producto_cursor_1');
        const loteCaptura = page.locator('#txtDocumento_Detalle_Lote_cursor_1');

        await ingresarAplicacion(page, testAdminConfig);
        await nuevoDocumento360(page, TX[0], TX[1]);
        const numero = await guardarDocumento360(page);

        try {
            await escribirProductoDocumento(page, CODIGO_BUSQUEDA);
            await expect(productoCaptura,
                `Al buscar ${CODIGO_BUSQUEDA} no quedó el producto ${PRODUCTO}`
            ).toHaveValue(PRODUCTO, { timeout: 10000 });
            await expect(loteCaptura, 'No está el campo Lote en el detalle del documento')
                .toBeAttached({ timeout: 10000 });
            await expect(loteCaptura,
                `Al buscar ${CODIGO_BUSQUEDA} no quedó el lote ${LOTE}`
            ).toHaveValue(LOTE, { timeout: 10000 });
        } finally {
            const confirmar = page.locator('button.swal2-confirm').filter({ visible: true });
            if (await existe(confirmar, 3000)) {
                await confirmar.click();
            }
            await eliminarDocumentoActual360(page).catch(() => undefined);
        }
        await expect(page.locator('#txtDocumento .dx-texteditor-input'),
            `No se eliminó el documento ${numero}`).toHaveValue('');
        await cerrarSesion360(page);
    });
});
