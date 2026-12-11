import { test, expect } from '@playwright/test';
import {
    abrirCambioPeriodo360,
    abrirMaestros360,
    cerrarSesion360,
    guardarPeriodo360,
    ingresarAplicacion,
    leerPeriodoEncabezado360
} from '../../Funciones/HelpersHgi360PW.js';
import {
    testAdminConfig,
    testHappgiAdminConfig,
    testHappgiPosConfig,
    testPosWebConfig
} from '../../ParametrosPruebas/ParametrosPruebas.js';

/* ----------------------------- Hgi360 (ERP web React) ----------------------------- */

/**
 * Con el maestro Terceros abierto se cambia de periodo: la aplicación debe recargar y cerrar la pestaña abierta.
 * Se usa el periodo anterior al actual y al final se deja el periodo original.
 */
async function ejecutarPrueba360(page, config) {
    const gridTerceros = page.locator('[data-testid="gridTerceros"]').filter({ visible: true });
    await ingresarAplicacion(page, config);
    await abrirMaestros360(page, 'Terceros', 'terceros');
    await expect(gridTerceros.first(), 'No abrió el maestro Terceros').toBeAttached({ timeout: 30000 });

    const original = await leerPeriodoEncabezado360(page);
    await abrirCambioPeriodo360(page);
    const numero = parseInt(original.periodo, 10);
    const otro = numero > 1 ? numero - 1 : numero + 1;
    await guardarPeriodo360(page, otro);

    try {
        await expect(gridTerceros, 'No se refrescó la página al cambiar de periodo').toHaveCount(0, { timeout: 15000 });
    } finally {
        await abrirCambioPeriodo360(page);
        await guardarPeriodo360(page, original.periodo, original.anio);
    }
    await cerrarSesion360(page);
}

test.describe('Prueba validacion recarga pagina Admin - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('validacion recarga pagina luego de cambiar periodo Admin - Test Hgi360', async ({ page }) => {
        await ejecutarPrueba360(page, testAdminConfig);
    });
});

test.describe.skip('Prueba validacion recarga pagina happgi Admin', () => {
    test('validacion recarga pagina luego de cambiar periodo testhappgi Admin', async ({ page }) => {
        await page.goto(testHappgiAdminConfig.pagina);
        // Pendiente: migrar ejecutarPrueba Happgi con HelpersHappgiPW cuando exista.
    });
});

// [02-nov-2026] Comentado: solo se corren las pruebas en ambientes de test (test.hgi360.com / test.happgi.com).
// test.describe('Prueba validacion recarga pagina Hgi360 Pos', () => {
//     test.beforeEach(async ({ page }) => {
//         await page.goto(hgiPosConfig.pagina);
//     });
//     test('validacion recarga pagina luego de cambiar periodo Hgi360 Pos', async ({ page }) => {
//         await ejecutarPrueba360(page, hgiPosConfig);
//     });
// });

test.describe('Prueba validacion recarga pagina Pos - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPosWebConfig.pagina);
    });

    test('validacion recarga pagina luego de cambiar periodo Pos - Test Hgi360', async ({ page }) => {
        await ejecutarPrueba360(page, testPosWebConfig);
    });
});

test.describe.skip('Prueba validacion recarga pagina testhappgi Pos', () => {
    test('validacion recarga pagina luego de cambiar periodo testhappgi Pos', async ({ page }) => {
        await page.goto(testHappgiPosConfig.pagina);
        // Pendiente: migrar ejecutarPrueba Happgi con HelpersHappgiPW cuando exista.
    });
});

// [02-nov-2026] Comentado: solo se corren las pruebas en ambientes de test (test.hgi360.com / test.happgi.com).
// test.describe('Prueba validacion recarga pagina offline Pos', () => {
//     test.beforeEach(async ({ page }) => {
//         await page.goto(offPosConfig.pagina);
//     });
//     test('validacion recarga pagina luego de cambiar periodo offline Pos', async ({ page }) => {
//         // ingresarAplicacionOffline + ejecutarPrueba Happgi
//     });
// });