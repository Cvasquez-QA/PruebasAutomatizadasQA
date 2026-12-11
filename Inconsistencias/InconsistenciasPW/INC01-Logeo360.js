import { test, expect } from '@playwright/test';
import { cerrarSesion360, ingresarAplicacion } from '../../Funciones/HelpersHgi360PW.js';
import { hgiAdminConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';

const testAdminConfig = {
    pagina: 'https://test.hgi360.com',
    empresa: '8902',
    usuario: 'AutAdmin',
    clave: 'Calidad2026*',
};

const ejecutarPrueba = async (page, config) => {
    await ingresarAplicacion(page, config);
    await expect(page.locator('#ErpSidebarModulos'), 'No se ingresó al aplicativo Hgi360').toBeVisible();
    await cerrarSesion360(page);
};

test.describe('INC01 Logeo Hgi360 - Test Hgi360 Admin', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('INC01 Logeo Hgi360 - Test Hgi360 Admin', async ({ page }) => {
        await ejecutarPrueba(page, testAdminConfig);
    });
});

// [02-nov-2026] Comentado: solo se corren las pruebas en ambientes de test (test.hgi360.com / test.happgi.com).
// test.describe('INC01 Logeo Hgi360 - Hgi360 Admin', () => {
//     test.beforeEach(async ({ page }) => {
//         await page.goto(hgiAdminConfig.pagina);
//     });
//     test('INC01 Logeo Hgi360 - Hgi360 Admin', async ({ page }) => {
//         await ejecutarPrueba(page, hgiAdminConfig);
//     });
// });
