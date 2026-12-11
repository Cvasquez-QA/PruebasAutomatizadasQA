import { test, expect } from '@playwright/test';
import {
    abrirUtilitarios360,
    cerrarPestana360,
    cerrarSesion360,
    ingresarAplicacion
} from '../../Funciones/HelpersHgi360PW.js';
import { testContableConfig, testHappgiContableConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';

// En mi happgi no se han publicado unos cambios, por lo que la pruebas fallan

test.describe('Prueba INC054 testERP Contable', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testContableConfig.pagina);
    });

    test('Prueba INC054 prueba Check Detalle Extracto testerp Contable', async ({ page }) => {
        await ingresarAplicacion(page, testContableConfig);
        await abrirUtilitarios360(page, 'Conciliación');
        await expect(page.locator('#txtConciliacion_DetalleExtracto').filter({ hasText: 'Detalle Extracto' }),
            'No se encontró el check "Detalle Extracto" en Conciliación').toBeVisible({ timeout: 20000 });
        await cerrarPestana360(page);
        await cerrarSesion360(page);
    });
});

test.describe.skip('Prueba INC054 testHappgi Contable', () => {
    test('Prueba INC054 prueba Check Detalle Extracto testHappgi Contable', async ({ page }) => {
        await page.goto(testHappgiContableConfig.pagina);
        // Pendiente: migrar prueba Happgi (menú Utilitarios legacy) con HelpersHappgiPW cuando exista.
    });
});

// [02-nov-2026] Comentado: solo se corren las pruebas en ambientes de test (test.hgi360.com / test.happgi.com).
// test.describe('Prueba INC054 hgi360 Contable', () => { ... miContableConfig ... });
// test.describe('Prueba INC054 deverp Contable', () => { ... devContableConfig ... });