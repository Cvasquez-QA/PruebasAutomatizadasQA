import { test, expect } from '@playwright/test';
import {
    abrirMaestros360,
    cerrarPestana360,
    cerrarSesion360,
    ingresarAplicacion,
    nuevoRegistroGrid360,
    existe
} from '../../Funciones/HelpersHgi360PW.js';
import { testAdminConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';

/** INC102 - Maestro Ciudades, registro nuevo: el desplegable de Departamento muestra "05 - ANTIOQUIA". No se guarda nada. */

const DEPARTAMENTO = '05 - ANTIOQUIA';

test.describe('INC102 DROPDOWN Admin - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('INC102 DROPDOWN', async ({ page }) => {
        await ingresarAplicacion(page, testAdminConfig);
        await abrirMaestros360(page, 'Ciudades', 'localizacion');
        await nuevoRegistroGrid360(page, 'gridCiudades');
        const departamento = page.locator('[id*="Departamento"] .dx-lookup-field, [id*="Departamento"] .dx-dropdowneditor-input-wrapper').filter({ visible: true });
        await expect(departamento.first(), 'No se encontró el campo Departamento de la ciudad').toBeAttached({ timeout: 15000 });
        await departamento.first().click();
        const opcion = page.locator('.dx-overlay-content').filter({ visible: true }).locator('.dx-list-item').filter({ hasText: DEPARTAMENTO });
        await expect(opcion.first(), `No se muestra la opción "${DEPARTAMENTO}" en el dropdown`).toBeAttached({ timeout: 10000 });
        await page.keyboard.press('Escape');
        const cancelar = page.locator('[id^="BtnCancelar"]').filter({ visible: true });
        if (await existe(cancelar)) {
            await cancelar.first().click();
        }
        await cerrarPestana360(page);
        await cerrarSesion360(page);
    });
});