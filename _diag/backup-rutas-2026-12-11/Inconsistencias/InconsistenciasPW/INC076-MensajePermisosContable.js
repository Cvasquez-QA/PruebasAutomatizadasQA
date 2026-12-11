import { test, expect } from '@playwright/test';
import { abrirMaestros360, cerrarSesion360, ingresarAplicacion } from '../../Funciones/HelpersHgi360PW.js';

test.describe('Prueba INC076 Mensaje permisos testERP Contable', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('https://test.hgi360.com');
    });

    test('Prueba INC076 Mensaje permisos testERP Contable', async ({ page }) => {
        const mensajePermisos = page.locator('.swal2-content div').filter({ hasText: 'El usuario no tiene permisos para la ejecución' });
        await ingresarAplicacion(page, { empresa: '8902', usuario: 'activosfijos', clave: '123' });
        await abrirMaestros360(page, 'Activos');
        await expect(mensajePermisos).toHaveCount(0);
        await page.locator('[class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1).click();
        await page.waitForTimeout(1500);
        await expect(mensajePermisos).toHaveCount(0);
        await cerrarSesion360(page);
    });
});