import { test } from '@playwright/test';
import { cerrarSesion360, ingresarAplicacion } from '../../../../../Funciones/HelpersHgi360PW.js';
import { ejecutarProceso360 } from '../../../../../Funciones/HelpersProcesos360PW.js';
import { testAdmin8901Config } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Cada proceso se ejecuta con su botón: Cartera #ProcesosCarteraContainer_BtnEjecutar,
// Pedidos #ProcesosPedidosContainer_BtnEjecutar e Inventario / Inventario con saldo inicial
// #ProcesosGeneralesContainer_BtnEjecutar (ver Funciones/HelpersProcesos360PW.js).
const PROCESOS = ['Cartera', 'Pedidos', 'Inventario', 'Inventario con saldo inicial'];

async function ejecutarPrueba(page, config, ingresar) {
    await ingresar(page, config);
    for (const proceso of PROCESOS) {
        await ejecutarProceso360(page, proceso);
    }
    await cerrarSesion360(page);
}

test.describe('Prueba Procesos - Test Hgi360 Standard', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdmin8901Config.pagina);
    });

    test('Prueba ejecucion todos los procesos Test Hgi360 Standard - Test Hgi360 Standard', async ({ page }) => {
        await ejecutarPrueba(page, testAdmin8901Config, ingresarAplicacion);
    });
});

// Producción (hgi360.com) deshabilitada en HGI360 Standard, igual que en la versión TestCafe:
// test.describe('Prueba Procesos - Hgi360 Admin', () => {
//     test.beforeEach(async ({ page }) => {
//         await page.goto(hgiAdminConfig.pagina);
//     });
//
//     test('Prueba ejecucion todos los procesos - Hgi360 Admin', async ({ page }) => {
//         await ejecutarPrueba(page, hgiAdminConfig, ingresarAplicacion);
//     });
// });
