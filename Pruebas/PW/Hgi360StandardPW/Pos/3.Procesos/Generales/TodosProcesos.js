import { test } from '@playwright/test';
import {
    cerrarSesion360,
    ingresarAplicacion
} from '../../../../../../Funciones/HelpersHgi360PW.js';
import { ejecutarProceso360 } from '../../../../../../Funciones/HelpersProcesos360PW.js';

import { testPosWeb8901Config } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Procesos del módulo POS (test.hgi360.com, AutPos). En el menú Procesos del POS están:
// Inventario, Inventario con saldo inicial y Cartera (no hay Pedidos).
// Cada proceso se ejecuta con su botón: Cartera #ProcesosCarteraContainer_BtnEjecutar e
// Inventario / Inventario con saldo inicial #ProcesosGeneralesContainer_BtnEjecutar.
const PROCESOS = ['Cartera', 'Inventario con saldo inicial', 'Inventario'];

async function ejecutarPrueba(page, config) {
    await ingresarAplicacion(page, config);
    for (const proceso of PROCESOS) {
        await ejecutarProceso360(page, proceso);
    }
    await cerrarSesion360(page);
}

test.describe('Prueba Procesos testERP Pos - Test Hgi360 Standard', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPosWeb8901Config.pagina);
    });

    test('Test Hgi360 Standard - Prueba ejecucion todos los procesos testerp', async ({ page }) => {
        await ejecutarPrueba(page, testPosWeb8901Config);
    });
});
