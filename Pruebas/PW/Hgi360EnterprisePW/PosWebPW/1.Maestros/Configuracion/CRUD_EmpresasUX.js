import { test, expect } from '@playwright/test';
import {
    ingresarAplicacion,
    cerrarSesion360,
    cerrarPestana360,
    buscarEnGrid360,
    filaGrid360
} from '../../../../../../Funciones/HelpersHgi360PW.js';
import { abrirMaestroPos360 as abrirMaestros360 } from '../../../../../../Funciones/MenuMaestros360PW.js';

import { testPosWebConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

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

test.describe('Prueba Empresas testERP Pos - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPosWebConfig.pagina);
    });

    test('Test Hgi360 - Prueba Empresas Consulta miHgi360', async ({ page }) => {
        await ejecutarPrueba(page, testPosWebConfig, ingresarAplicacion);
    });
});
