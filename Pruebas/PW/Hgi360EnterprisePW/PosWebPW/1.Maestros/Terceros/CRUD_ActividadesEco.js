import { test } from '@playwright/test';
import { ejecutarCrudMaestro } from '../../../../../../Funciones/HelpersMaestros360PW.js';
import { testPosWebConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Actividades Eco - test.hgi360.com (POS > Maestros > terceros).
// Selectores validados en el navegador el 16-oct-2026. El flujo (crear, buscar, editar, eliminar)
// está en Funciones/HelpersMaestros360.js.
const MAESTRO = {
    maestro: 'Actividades Eco',
    grupo: 'terceros',
    grid: 'gridActividadesEconomicas',
    guardar: 'BtnGuardarActividadEconomica_btn',
    campoCodigo: 'txtActividadEconomica_Id',
    codigo: 'QAACT1',
    crear: [
        { id: 'txtActividadEconomica_Descripcion', valor: 'descActividadEco' }
    ],
    editar: [
        { id: 'txtActividadEconomica_Descripcion', valor: 'nuevaDescActividadEco' }
    ],
    validarEditado: 'nuevaDescActividadEco'
};

test.describe('Prueba ActividadesEco testERP Pos - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPosWebConfig.pagina);
    });

    test('Test Hgi360 - Prueba CRUD ActividadesEco testerp', async ({ page }) => {
        await ejecutarCrudMaestro(page, testPosWebConfig, MAESTRO);
    });
});
