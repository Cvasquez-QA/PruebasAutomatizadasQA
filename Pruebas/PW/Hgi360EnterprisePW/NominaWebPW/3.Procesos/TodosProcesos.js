import { test } from '@playwright/test';
import {
    cerrarSesion360,
    ingresarAplicacion
} from '../../../../../Funciones/HelpersHgi360PW.js';
import { ejecutarProceso360 } from '../../../../../Funciones/HelpersProcesos360PW.js';
import { testNominaConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Omitida: el menú Procesos del usuario de Nómina solo tiene procesos de nómina (Liquidación de Periodo,
// Prima, Vacaciones, Cesantías...), no Cartera, Pedidos ni Inventario (revisado el 05-nov-2026).
// Los procesos de nómina se prueban en 4.Procesos.
const PROCESOS = ['Cartera', 'Pedidos', 'Inventario', 'Inventario con saldo inicial'];

async function ejecutarPrueba(page, config, ingresar) {
    await ingresar(page, config);
    for (const proceso of PROCESOS) {
        await ejecutarProceso360(page, proceso);
    }
    await cerrarSesion360(page);
}

test.describe('Prueba Procesos - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testNominaConfig.pagina);
    });

    test.skip('Prueba ejecucion todos los procesos Test Hgi360 - Test Hgi360', async ({ page }) => {
        await ejecutarPrueba(page, testNominaConfig, ingresarAplicacion);
    });
});
