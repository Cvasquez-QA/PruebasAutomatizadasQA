import { test, expect } from '@playwright/test';
import { abrirHerramientas360, cerrarSesion360, ingresarAplicacion, textoExacto, existe } from '../../Funciones/HelpersHgi360PW.js';
import {
    hgiAdminConfig,
    testAdminConfig,
    testHappgiAdminConfig,
    hgiPosConfig,
    testPosWebConfig,
    testHappgiPosConfig
} from '../../ParametrosPruebas/ParametrosPruebas.js';

async function ejecutarPrueba360(page, config) {
    await ingresarAplicacion(page, config);
    await abrirHerramientas360(page, 'Parámetros');
    const pestanas = page.locator('[id^="tabs_parametros_"]').filter({ visible: true });
    await expect(pestanas, 'No cargaron las pestañas de Parámetros').toBeAttached({ timeout: 20000 });
    const editar = page.locator('#BtnEditar, #BtnEditar_btn').filter({ visible: true });
    if (await existe(editar, 2000)) {
        await editar.nth(0).click();
        await page.waitForTimeout(2000);
    }
    const total = await pestanas.count();
    for (let i = 0; i < total; i++) {
        await pestanas.nth(i).click();
        await page.waitForTimeout(1500);
        const id = await pestanas.nth(i).getAttribute('id');
        await expect(
            page.locator('span, label, div').filter({ visible: true }).filter({ hasText: textoExacto('Saldos (0)') }),
            `El parámetro Saldos (0) existe (pestaña ${id})`
        ).toHaveCount(0);
    }
    const cancelar = page.locator('[id^="BtnCancelar"]').filter({ visible: true });
    if (await existe(cancelar, 2000)) {
        await cancelar.nth(0).click();
        await page.waitForTimeout(1000);
        const confirmar = page.locator('button.swal2-confirm').filter({ visible: true });
        if (await existe(confirmar, 2000)) {
            await confirmar.click();
        }
    }
    await cerrarSesion360(page);
}

test.describe('Prueba INC036 Admin - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('Prueba INC036 Parametro Saldos 0 Admin - Test Hgi360', async ({ page }) => {
        await ejecutarPrueba360(page, testAdminConfig);
    });
});

// [02-nov-2026] Comentado: solo se corren las pruebas en ambientes de test (test.hgi360.com / test.happgi.com).
// test.describe('Prueba INC036 Hgi360 Admin', () => {
//     test.beforeEach(async ({ page }) => {
//         await page.goto(hgiAdminConfig.pagina);
//     });
//     test('Prueba INC036 Parametro Saldos 0 Hgi360', async ({ page }) => {
//         await ejecutarPrueba360(page, hgiAdminConfig);
//     });
// });

test.describe.skip('Prueba INC036 testhappgi Admin', () => {
    test('Prueba INC036 Parametro Saldos 0 testhappgi', async ({ page }) => {
        await page.goto(testHappgiAdminConfig.pagina);
        // Pendiente: migrar con HelpersHappgiPW cuando exista.
    });
});

test.describe('Prueba INC036 Pos - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPosWebConfig.pagina);
    });

    test('Prueba INC036 Parametro Saldos 0 Pos - Test Hgi360', async ({ page }) => {
        await ejecutarPrueba360(page, testPosWebConfig);
    });
});

// [02-nov-2026] Comentado: solo se corren las pruebas en ambientes de test (test.hgi360.com / test.happgi.com).
// test.describe('Prueba INC036 Hgi360 Pos', () => {
//     test.beforeEach(async ({ page }) => {
//         await page.goto(hgiPosConfig.pagina);
//     });
//     test('Prueba INC036 Parametro Saldos 0 Hgi360', async ({ page }) => {
//         await ejecutarPrueba360(page, hgiPosConfig);
//     });
// });

test.describe.skip('Prueba INC036 testhappgi Pos', () => {
    test('Prueba INC036 Parametro Saldos 0 testhappgi', async ({ page }) => {
        await page.goto(testHappgiPosConfig.pagina);
        // Pendiente: migrar con HelpersHappgiPW cuando exista.
    });
});