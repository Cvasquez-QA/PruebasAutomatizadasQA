import { test, expect } from '@playwright/test';
import { abrirMaestros360, cerrarSesion360, ingresarAplicacion } from '../../Funciones/HelpersHgi360PW.js';
import { testAdminConfig, testHappgiAdminConfig, testHappgiPosConfig, testPosWebConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';

/* ----------------------------- Hgi360 (ERP web React) ----------------------------- */

/** Al actualizar los saldos desde el maestro de Productos (grid de saldos del producto) no debe salir ningún aviso. */
async function ejecutarPrueba360(page, config) {
    const grid = page.locator('[data-testid="gridProductos"]').filter({ visible: true });
    const gridSaldos = page.locator('[data-testid="gridProductosSaldos"], #gridProductosSaldos').filter({ visible: true });
    await ingresarAplicacion(page, config);
    await abrirMaestros360(page, 'Productos', 'productos');
    const editar = grid.locator('[aria-label="Editar"]');
    await expect(editar.first(), 'No cargó el maestro Productos').toBeAttached({ timeout: 30000 });
    await editar.nth(0).click();
    const pestanaSaldos = page.locator('#Tab_Maestro_Productos_Saldos_link');
    await expect(pestanaSaldos, 'El producto no tiene la pestaña Saldos').toBeVisible({ timeout: 20000 });
    await pestanaSaldos.click();
    await expect(gridSaldos.first(), 'No se mostró la grid de saldos del producto').toBeAttached({ timeout: 20000 });
    const actualizar = gridSaldos.locator('[aria-label="Actualizar"], .dx-icon-refresh').filter({ visible: true });
    await expect(actualizar.first(), 'No está el botón de actualizar saldos del producto').toBeAttached({ timeout: 15000 });
    await actualizar.nth(0).click();
    await page.waitForTimeout(3000);
    const aviso = page.locator('.swal2-popup').filter({ visible: true });
    const texto = await aviso.count() ? (await aviso.innerText()).replace(/\s+/g, ' ') : '';
    expect(texto, `Se está generando el mensaje al actualizar saldos desde el maestro de productos: ${texto}`).toBe('');
    const cancelar = page.locator('[id^="BtnCancelarProducto"]').filter({ visible: true });
    if (await cancelar.count()) {
        await cancelar.nth(0).click();
    }
    await cerrarSesion360(page);
}

test.describe('Prueba validacion mensaje actualizar saldos Admin - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('validacion mensaje al actualizar saldo desde el maestro Productos Admin - Test Hgi360', async ({ page }) => {
        await ejecutarPrueba360(page, testAdminConfig);
    });
});

test.describe.skip('Prueba validacion mensaje actualizar saldos happgi Admin', () => {
    test('validacion mensaje al actualizar saldo desde el maestro Productos testhappgi Admin', async ({ page }) => {
        await page.goto(testHappgiAdminConfig.pagina);
        // Pendiente: migrar ejecutarPrueba Happgi con HelpersHappgiPW cuando exista.
    });
});

// [02-nov-2026] Comentado: solo se corren las pruebas en ambientes de test (test.hgi360.com / test.happgi.com).
// test.describe('Prueba validacion mensaje actualizar saldos Hgi360 Pos', () => { ... hgiPosConfig ... });

test.describe('Prueba validacion mensaje actualizar saldos Pos - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPosWebConfig.pagina);
    });

    test('validacion mensaje al actualizar saldo desde el maestro Productos Pos - Test Hgi360', async ({ page }) => {
        await ejecutarPrueba360(page, testPosWebConfig);
    });
});

test.describe.skip('Prueba validacion mensaje actualizar saldos testhappgi Pos', () => {
    test('validacion mensaje al actualizar saldo desde el maestro Productos testhappgi Pos', async ({ page }) => {
        await page.goto(testHappgiPosConfig.pagina);
        // Pendiente: migrar ejecutarPrueba Happgi con HelpersHappgiPW cuando exista.
    });
});

// [02-nov-2026] Comentado: solo se corren las pruebas en ambientes de test (test.hgi360.com / test.happgi.com).
// test.describe('Prueba validacion mensaje actualizar saldos offline Pos', () => { ... offPosConfig ... });