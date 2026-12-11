import { test } from '@playwright/test';
import { ejecutarCrudMaestro } from '../../../../../../Funciones/HelpersMaestros360PW.js';
import { testPosWebConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// PT11 - test.hgi360.com, módulo POS (Maestros > terceros).
// Selectores validados en el navegador. El flujo (crear, buscar, editar, eliminar)
// está en Funciones/HelpersMaestros360.js.
// En POS el Subsector es el parámetro de terceros 1 (menú PT11).
const MAESTRO = {
    maestro: 'PT11',
    grupo: 'terceros',
    grid: 'gridTerParametro1',
    guardar: 'BtnGuardarTerParametro1_btn',
    campoCodigo: 'txtTerParametro1_StrIdParametro',
    codigo: 'QASUB1',
    crear: [
        { id: 'txtTerParametro1_StrDescripcion', valor: 'descSubsector' }
    ],
    editar: [
        { id: 'txtTerParametro1_StrDescripcion', valor: 'nuevaDescSubsector' }
    ],
    validarEditado: 'nuevaDescSubsector'
};

test.describe('Prueba Subsector testHgi360 POS - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPosWebConfig.pagina);
    });

    test('Test Hgi360 - Prueba CRUD Subsector testHgi360', async ({ page }) => {
        await ejecutarCrudMaestro(page, testPosWebConfig, MAESTRO);
    });
});
