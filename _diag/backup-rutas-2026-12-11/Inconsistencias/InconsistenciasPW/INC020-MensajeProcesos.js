import { test, expect } from '@playwright/test';
import {
    abrirProcesos360,
    cerrarPestana360,
    cerrarSesion360,
    ingresarAplicacion,
    existe
} from '../../Funciones/HelpersHgi360PW.js';
import {
    hgiAdminConfig,
    testAdminConfig,
    testHappgiAdminConfig,
    hgiPosConfig,
    testPosWebConfig,
    testHappgiPosConfig
} from '../../ParametrosPruebas/ParametrosPruebas.js';

/* ----------------------------- Hgi360 (ERP web React) ----------------------------- */

const dialogo360 = page => page.locator('.swal2-popup').filter({ visible: true });
const confirmar360 = page => page.locator('button.swal2-confirm').filter({ visible: true });
const toastError360 = page => page.locator('.erp-toast[data-type="error"]').filter({ visible: true });

async function ejecutarProceso360(page, nombre, esperaMs = 30000) {
    await abrirProcesos360(page, nombre);
    const btnEjecutar = page.locator('button, .dx-button').filter({ visible: true }).filter({ hasText: 'Ejecutar proceso' });
    if (await existe(btnEjecutar, 15000)) {
        await btnEjecutar.nth(0).click();
    }
    const completado = page => page.locator('div, span, p').filter({ visible: true }).filter({ hasText: /^\s*Proceso (completado|finalizado)/ });
    const fallido = page => page.locator('div, span, p').filter({ visible: true }).filter({ hasText: /^\s*Proceso (con error|fallido|no completado)/i });
    const inicio = Date.now();
    let avisos = 0;
    while (Date.now() - inicio < esperaMs) {
        if (await existe(toastError360(page), 500) || await existe(fallido(page), 500)) {
            const error = await existe(toastError360(page), 500) ? toastError360(page) : fallido(page);
            expect(false, `El proceso ${nombre} terminó con error: ${(await error.nth(0).innerText()).replace(/\s+/g, ' ').trim()}`).toBeTruthy();
        }
        if (await existe(dialogo360(page), 500) && avisos < 5) {
            await confirmar360(page).click();
            await page.waitForTimeout(2000);
            avisos++;
            continue;
        }
        if (await existe(completado(page), 500)) {
            break;
        }
        await page.waitForTimeout(1000);
    }
    await expect(completado(page), `El proceso ${nombre} no mostró el resultado ("Proceso completado" / "Proceso finalizado")`).toBeAttached();
    await cerrarPestana360(page);
}

async function ejecutarPruebaAdmin360(page, config) {
    await ingresarAplicacion(page, config);
    await ejecutarProceso360(page, 'Cartera');
    await ejecutarProceso360(page, 'Pedidos');
    await ejecutarProceso360(page, 'Inventario');
    await ejecutarProceso360(page, 'Inventario con saldo inicial');
    await cerrarSesion360(page);
}

async function ejecutarPruebaPos360(page, config) {
    await ingresarAplicacion(page, config);
    await ejecutarProceso360(page, 'Inventario');
    await ejecutarProceso360(page, 'Inventario con saldo inicial');
    await cerrarSesion360(page);
}

test.describe('Prueba Procesos - Test Hgi360 Admin', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('Prueba ejecucion todos los procesos - Test Hgi360 Admin', async ({ page }) => {
        await ejecutarPruebaAdmin360(page, testAdminConfig);
    });
});

// [02-nov-2026] Comentado: solo se corren las pruebas en ambientes de test (test.hgi360.com / test.happgi.com).
// test.describe('Prueba Procesos - Hgi360 Admin', () => {
//     test.beforeEach(async ({ page }) => {
//         await page.goto(hgiAdminConfig.pagina);
//     });
//     test('Prueba ejecucion todos los procesos - Hgi360 Admin', async ({ page }) => {
//         await ejecutarPruebaAdmin360(page, hgiAdminConfig);
//     });
// });

test.describe.skip('Prueba Procesos testHappgi Admin', () => {
    test('Prueba ejecucion todos los procesos testHappgi', async ({ page }) => {
        await page.goto(testHappgiAdminConfig.pagina);
        // Pendiente: migrar con HelpersHappgiPW cuando exista.
    });
});

test.describe('Prueba Procesos - Test Hgi360 Pos', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPosWebConfig.pagina);
    });

    test('Prueba ejecucion todos los procesos - Test Hgi360 Pos', async ({ page }) => {
        await ejecutarPruebaPos360(page, testPosWebConfig);
    });
});

// [02-nov-2026] Comentado: solo se corren las pruebas en ambientes de test (test.hgi360.com / test.happgi.com).
// test.describe('Prueba Procesos - Hgi360 Pos', () => {
//     test.beforeEach(async ({ page }) => {
//         await page.goto(hgiPosConfig.pagina);
//     });
//     test('Prueba ejecucion todos los procesos - Hgi360 Pos', async ({ page }) => {
//         await ejecutarPruebaPos360(page, hgiPosConfig);
//     });
// });

test.describe.skip('Prueba Procesos testHappgi Pos', () => {
    test('Prueba ejecucion todos los procesos testHappgi', async ({ page }) => {
        await page.goto(testHappgiPosConfig.pagina);
        // Pendiente: migrar con HelpersHappgiPW cuando exista.
    });
});