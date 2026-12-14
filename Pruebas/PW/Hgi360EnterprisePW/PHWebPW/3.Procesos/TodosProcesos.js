import { test } from '@playwright/test';
import {
    cerrarSesion360,
    ingresarAplicacion
} from '../../../../../Funciones/HelpersHgi360PW.js';
import { ejecutarProceso360 } from '../../../../../Funciones/HelpersProcesos360PW.js';
import { testPhConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

// PH > Procesos solo tiene Generales > Cartera (menú revisado en vivo el 14-dic-2026, AutPH): se quitaron Pedidos,
// Inventario e Inventario con saldo inicial. Cartera se ejecuta con #ProcesosCarteraContainer_BtnEjecutar
// (ver Funciones/HelpersProcesos360PW.js).
const PROCESOS = ['Cartera'];

async function ejecutarPrueba(page, config, ingresar) {
    await ingresar(page, config);
    for (const proceso of PROCESOS) {
        await ejecutarProceso360(page, proceso);
    }
    await cerrarSesion360(page);
}

test.describe('Prueba Procesos - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPhConfig.pagina);
    });

    test('Prueba ejecucion todos los procesos Test Hgi360 - Test Hgi360', async ({ page }) => {
        await ejecutarPrueba(page, testPhConfig, ingresarAplicacion);
    });
});
