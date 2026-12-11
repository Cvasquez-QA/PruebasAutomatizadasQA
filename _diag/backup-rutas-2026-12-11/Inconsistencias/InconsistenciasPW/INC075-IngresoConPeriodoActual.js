import { test, expect } from '@playwright/test';
import { abrirCambioPeriodo360, cerrarSesion360, ingresarAplicacion } from '../../Funciones/HelpersHgi360PW.js';
import { testAdminConfig, testHappgiAdminConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';

/** En Cambiar Periodo la lista de años debe venir en orden descendente (el año actual primero). */
async function ejecutarPrueba360(page, config) {
    await ingresarAplicacion(page, config);
    await abrirCambioPeriodo360(page);
    const opciones = page.locator('.dx-overlay-content').filter({ visible: true }).locator('.dx-list-item');
    await page.locator('#TxtCambioPeriodo_Anyo .dx-lookup-field').click();
    await expect(opciones.first()).toBeAttached({ timeout: 10000 });
    expect(await opciones.count()).toBeGreaterThanOrEqual(2);
    const anno1 = Number((await opciones.nth(0).innerText()).trim().split(/\s|-/)[0]);
    const anno2 = Number((await opciones.nth(1).innerText()).trim().split(/\s|-/)[0]);
    await page.keyboard.press('Escape');
    expect(anno1, `Los años NO están en orden descendente (${anno1}, ${anno2})`).toBeGreaterThan(anno2);
    await page.keyboard.press('Escape');
    await cerrarSesion360(page);
}

test.describe('Prueba INC075 Ingreso con Periodo Actual Admin - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('Prueba INC075 Ingreso con Periodo Actual Admin - Test Hgi360', async ({ page }) => {
        await ejecutarPrueba360(page, testAdminConfig);
    });
});

test.describe.skip('Prueba INC075 Ingreso con Periodo Actual Happgi', () => {
    test('INC075 Ingreso con Periodo Actual Happgi', async ({ page }) => {
        await page.goto(testHappgiAdminConfig.pagina);
        // Pendiente: migrar con HelpersHappgiPW cuando exista.
    });
});