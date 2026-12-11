import { test } from '@playwright/test';
import {
    cerrarSesion360,
    ingresarAplicacion
} from '../../../../../Funciones/HelpersHgi360PW.js';
import { ejecutarProceso360 } from '../../../../../Funciones/HelpersProcesos360PW.js';
import { testGourmetConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

// En el menú Procesos de POS Gourmet solo están Inventario e Inventario con saldo inicial (revisado el 05-nov-2026).
// Se ejecutan con #ProcesosGeneralesContainer_BtnEjecutar (ver Funciones/HelpersProcesos360PW.js).
const PROCESOS = ['Inventario', 'Inventario con saldo inicial'];

async function ejecutarPrueba(page, config, ingresar) {
    await ingresar(page, config);
    for (const proceso of PROCESOS) {
        await ejecutarProceso360(page, proceso);
    }
    await cerrarSesion360(page);
}

test.describe('Prueba Procesos - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testGourmetConfig.pagina);
    });

    test('Prueba ejecucion todos los procesos Test Hgi360 - Test Hgi360', async ({ page }) => {
        await ejecutarPrueba(page, testGourmetConfig, ingresarAplicacion);
    });
});
