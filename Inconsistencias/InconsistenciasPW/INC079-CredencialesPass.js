import { test, expect } from '@playwright/test';
import { cerrarSesion360, ingresarAplicacion } from '../../Funciones/HelpersHgi360PW.js';
import { testAdminConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * INC079 - Un usuario con caracteres especiales (* y #) en la contraseña debe poder ingresar.
 */
async function ejecutarPrueba(page, config) {
    await ingresarAplicacion(page, { ...config, usuario: 'h20', clave: 'crca*0809#' });
    await expect(page.locator('#divpanelmaster .dropdown-toggle.erp-user-trigger'))
        .toBeAttached({ timeout: 30000 });
    await cerrarSesion360(page);
}

test.describe('Prueba INC079 Admin - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('Prueba INC079 Credenciales Pass', async ({ page }) => {
        await ejecutarPrueba(page, testAdminConfig);
    });
});