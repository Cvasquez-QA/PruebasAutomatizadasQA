import { test, expect } from '@playwright/test';
import {
    ingresarAplicacion,
    cerrarSesion360,
    cerrarPestana360,
    buscarEnGrid360,
    filaGrid360
} from '../../../../../../Funciones/HelpersHgi360PW.js';
import { abrirMaestroPos360 as abrirMaestros360 } from '../../../../../../Funciones/MenuMaestros360PW.js';

import { testPosWeb8901Config } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// test.hgi360.com (React): el grid es [data-testid="gridEmpresas"] (POS > Maestros > Configuración).
const GRID = 'gridEmpresas';
const IDENTIFICACION = '811021438';

async function ejecutarPrueba(page, config, ingresar) {
    await ingresar(page, config);
    await abrirMaestros360(page, 'Empresas');
    await buscarEnGrid360(page, GRID, IDENTIFICACION);
    await expect(filaGrid360(page, GRID, IDENTIFICACION).first(), `No se encontró la empresa con identificación ${IDENTIFICACION}`)
        .toBeAttached({ timeout: 15000 });
    await cerrarPestana360(page);
    await cerrarSesion360(page);
}

test.describe('Prueba Empresas testERP Pos - Test Hgi360 Standard', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPosWeb8901Config.pagina);
    });

    test('Test Hgi360 Standard - Prueba Empresas Consulta miHgi360', async ({ page }) => {
        await ejecutarPrueba(page, testPosWeb8901Config, ingresarAplicacion);
    });
});
