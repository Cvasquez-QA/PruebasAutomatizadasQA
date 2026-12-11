import { test, expect } from '@playwright/test';
import { abrirMaestros360, cerrarSesion360, ingresarAplicacion } from '../../Funciones/HelpersHgi360PW.js';
import { testHappgiPosConfig, testPosWebConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';

/** Hgi360 (ERP web): al editar un tercero se muestra su información general (Tipo de identificación). */
async function ejecutarPrueba360(page, config) {
    const grid = page.locator('[data-testid="gridTerceros"]').filter({ visible: true });
    await ingresarAplicacion(page, config);
    await abrirMaestros360(page, 'Terceros', 'terceros');
    const editar = grid.locator('[aria-label="Editar"]');
    await expect(editar.first(), 'No cargó el maestro Terceros').toBeAttached({ timeout: 30000 });
    await editar.nth(0).click();
    await expect(page.locator('#txtTercero_Tipo_Id .dx-lookup-field'), 'No se muestra la info general del tercero')
        .toBeVisible({ timeout: 15000 });
    const cancelar = page.locator('[id^="BtnCancelarTercero"]').filter({ visible: true });
    if (await cancelar.count()) {
        await cancelar.nth(0).click();
    }
    await cerrarSesion360(page);
}

// [02-nov-2026] Comentado: solo se corren las pruebas en ambientes de test (test.hgi360.com / test.happgi.com).
// test.describe('Prueba Terceros ERP Hgi360 POS', () => {
//     test.beforeEach(async ({ page }) => {
//         await page.goto(hgiPosConfig.pagina);
//     });
//     test('Prueba Terceros Hgi360 POS', async ({ page }) => {
//         await ejecutarPrueba360(page, hgiPosConfig);
//     });
// });

test.describe('Prueba Terceros ERP POS - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPosWebConfig.pagina);
    });

    test('Prueba Terceros POS - Test Hgi360', async ({ page }) => {
        await ejecutarPrueba360(page, testPosWebConfig);
    });
});

test.describe.skip('Prueba Terceros ERP testHappgi', () => {
    test('Prueba Terceros testHappgi', async ({ page }) => {
        await page.goto(testHappgiPosConfig.pagina);
        // Pendiente: migrar ejecutarPruebaHappgi con HelpersHappgiPW cuando exista.
    });
});