import { test, expect } from '@playwright/test';
import {
    accionFilaGrid360,
    ingresarAplicacion,
    abrirMaestros360,
    cerrarSesion360,
    cerrarPestana360,
    buscarEnGrid360,
    filaGrid360,
    escribir,
    textoExacto
} from '../../../../../../Funciones/HelpersHgi360PW.js';
import { testGourmetConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// test.hgi360.com (React): el grid es [data-testid="gridEmpresas"] (Maestros > Configuración).
const GRID = 'gridEmpresas';
const IDENTIFICACION = '811021438';
// Se diligencian con los valores actuales de la empresa y se cancela, para no cambiar su configuración
const SECCIONAL_DIAN = 'NI';
const AMBIENTE_DIAN_NOMINA = '1 - Producción';

async function ejecutarPrueba(page, config, ingresar) {
    await ingresar(page, config);
    await abrirMaestros360(page, 'Empresas');
    await buscarEnGrid360(page, GRID, IDENTIFICACION);
    await expect(filaGrid360(page, GRID, IDENTIFICACION).first(), `No se encontró la empresa con identificación ${IDENTIFICACION}`)
        .toBeAttached({ timeout: 15000 });
    await accionFilaGrid360(page, GRID, IDENTIFICACION, 'Editar');
    await escribir(page.locator('#txtEmpresa_Seccional_Dian .dx-texteditor-input'), SECCIONAL_DIAN);
    await page.locator('#txtEmpresa_Ambiente_FE_Nomina .dx-lookup-field').first().click();
    await page.locator('.dx-overlay-content').filter({ visible: true }).locator('.dx-list-item')
        .filter({ hasText: textoExacto(AMBIENTE_DIAN_NOMINA) }).first().click();
    await page.locator('#BtnCancelarEmpresa_btn').first().click();
    await cerrarPestana360(page);
    await cerrarSesion360(page);
}

test.describe('Prueba Empresas - Test Hgi360 Gourmet', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testGourmetConfig.pagina);
    });

    test('Prueba Empresas Consulta Test Hgi360 - Test Hgi360 Gourmet', async ({ page }) => {
        await ejecutarPrueba(page, testGourmetConfig, ingresarAplicacion);
    });
});
