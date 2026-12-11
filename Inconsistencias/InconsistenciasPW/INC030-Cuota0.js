import { test, expect } from '@playwright/test';
import { cerrarSesion360, ingresarAplicacion } from '../../Funciones/HelpersHgi360PW.js';
import {
    agregarLineaDocumento,
    cargarDocumento360,
    eliminarDocumentoActual360,
    guardarDocumento360,
    nuevoDocumento360
} from '../../Funciones/HelpersDocumentos360PW.js';
import { hgiAdminConfig, testAdminConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * INC030 - El documento se crea con 1 cuota (pestaña Ubicación) y la conserva después de agregar
 * una línea y volver a cargarlo. TX INC030, producto 01 a 1000. El documento se elimina al final.
 */

const cuotas = page => page.locator('#Documento_Cuotas .dx-texteditor-input');

const leerCuotas = async (page) => {
    await page.locator('#tabs_documento_Ubicacion').click();
    await expect(cuotas(page), 'No apareció el campo Cuotas en Ubicación').toBeAttached({ timeout: 10000 });
    return cuotas(page).inputValue();
};

async function ejecutarPrueba(page, config) {
    await ingresarAplicacion(page, config);
    await nuevoDocumento360(page, 'INC030', 'INC030');
    const numero = await guardarDocumento360(page);

    try {
        await expect(await leerCuotas(page), 'No se está creando con cuota 1 por defecto').toBe('1');
        const detalleProducto = page.locator('#txtDocumento_Detalle_Producto_cursor_1');
        if (!await detalleProducto.isVisible()) {
            await page.locator('[id^="tabs_documento_"]').filter({ hasText: /Detalle|Documento/i }).nth(0).click();
            await page.waitForTimeout(1000);
        }
        await agregarLineaDocumento(page, '01', { valor: '1000' });
        await page.locator('#BtnGuardarDocumento_btn').filter({ visible: true }).click();
        await page.waitForTimeout(2500);
        await cargarDocumento360(page, numero);
        await expect(await leerCuotas(page), 'Se está cambiando la cuota 1 por defecto').toBe('1');
    } finally {
        await eliminarDocumentoActual360(page);
    }
    await cerrarSesion360(page);
}

test.describe('Prueba Cuota 0 Admin - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('Prueba Cuota 0 Admin - Test Hgi360', async ({ page }) => {
        await ejecutarPrueba(page, testAdminConfig);
    });
});

// [02-nov-2026] Comentado: solo se corren las pruebas en ambientes de test (test.hgi360.com / test.happgi.com).
// test.describe('Prueba Cuota 0 Admin Hgi360', () => {
//     test.beforeEach(async ({ page }) => {
//         await page.goto(hgiAdminConfig.pagina);
//     });
//     test('Prueba Cuota 0 Admin Hgi360', async ({ page }) => {
//         await ejecutarPrueba(page, hgiAdminConfig);
//     });
// });