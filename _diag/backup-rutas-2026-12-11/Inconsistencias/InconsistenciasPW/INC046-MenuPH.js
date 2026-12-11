import { test, expect } from '@playwright/test';
import { cerrarSesion360, ingresarAplicacion } from '../../Funciones/HelpersHgi360PW.js';
import { testAdminConfig, testHappgiAdminConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';

/** Hgi360 (ERP web): el usuario Administrativo no debe ver el módulo P.H en el menú lateral. */
async function ejecutarPrueba360(page, config) {
    await ingresarAplicacion(page, config);
    await expect(page.locator('#ErpSidebarModulos'), 'No cargó el menú lateral').toBeAttached({ timeout: 20000 });
    await expect(page.locator('#ErpSidebarModulos span').filter({ hasText: /^\s*P\.?\s?H\.?\s*$/i }))
        .toHaveCount(0, { timeout: 5000 });
    await cerrarSesion360(page);
}

test.describe('Prueba INC046 Admin - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('Prueba INC046 prueba menu PH Admin - Test Hgi360', async ({ page }) => {
        await ejecutarPrueba360(page, testAdminConfig);
    });
});

// [02-nov-2026] Comentado: solo se corren las pruebas en ambientes de test (test.hgi360.com / test.happgi.com).
// test.describe('Prueba INC046 Hgi360 Admin', () => {
//     test.beforeEach(async ({ page }) => {
//         await page.goto(hgiAdminConfig.pagina);
//     });
//     test('Prueba INC046 prueba menu PH Hgi360 admin', async ({ page }) => {
//         await ejecutarPrueba360(page, hgiAdminConfig);
//     });
// });

test.describe.skip('Prueba INC046 testhappgi Admin', () => {
    test('Prueba INC046 prueba menu PH testhappgi', async ({ page }) => {
        await page.goto(testHappgiAdminConfig.pagina);
        // Pendiente: migrar con HelpersHappgiPW cuando exista.
    });
});

// [02-nov-2026] Comentado: solo se corren las pruebas en ambientes de test (test.hgi360.com / test.happgi.com).
// test.describe('Prueba INC046 mihappgi Admin', () => {
//     test.beforeEach(async ({ page }) => {
//         await page.goto(miHappgiAdminConfig.pagina);
//     });
//     test('Prueba INC046 prueba menu PH mihappgi', async ({ page }) => {
//         // ingresarAplicacionMiHappgi + validación menú PH
//     });
// });