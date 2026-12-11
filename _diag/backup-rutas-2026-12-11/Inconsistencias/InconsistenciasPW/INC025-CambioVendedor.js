import { test, expect } from '@playwright/test';
import { cerrarSesion360, elegirEnLookup360, ingresarAplicacion } from '../../Funciones/HelpersHgi360PW.js';
import {
    cargarDocumento360,
    eliminarDocumentoActual360,
    elegirTerceroDocumento,
    guardarDocumento360,
    nuevoDocumento360
} from '../../Funciones/HelpersDocumentos360PW.js';
import { hgiAdminConfig, testAdminConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * INC025 - El vendedor elegido en el encabezado debe conservarse al guardar y volver a cargar el documento.
 * TX INC025, vendedor 0 - GENERAL. El documento se elimina al final.
 */

async function ejecutarPrueba(page, config) {
    await ingresarAplicacion(page, config);
    await nuevoDocumento360(page, 'INC025', 'INC025');
    await elegirTerceroDocumento(page, '811021438');
    await elegirEnLookup360(page, '#Documento_Vendedor', '0 - GENERAL', 'general');
    const numero = await guardarDocumento360(page);

    try {
        await cargarDocumento360(page, numero);
        await expect(page.locator('#Documento_Vendedor .dx-lookup-field'), 'No se cambió el vendedor por el seleccionado').toContainText('GENERAL');
    } finally {
        await eliminarDocumentoActual360(page);
    }
    await cerrarSesion360(page);
}

test.describe('Prueba Cambio de Vendedor - Test Hgi360 Admin', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('Prueba Cambio de vendedor - Test Hgi360 Admin', async ({ page }) => {
        await ejecutarPrueba(page, testAdminConfig);
    });
});

// [02-nov-2026] Comentado: solo se corren las pruebas en ambientes de test (test.hgi360.com / test.happgi.com).
// test.describe('Prueba Cambio de Vendedor - Hgi360 Admin', () => {
//     test.beforeEach(async ({ page }) => {
//         await page.goto(hgiAdminConfig.pagina);
//     });
//     test('Prueba Cambio de vendedor - Hgi360 Admin', async ({ page }) => {
//         await ejecutarPrueba(page, hgiAdminConfig);
//     });
// });