import { test } from '@playwright/test';
import { ejecutarCrudMaestro } from '../../../../../../Funciones/HelpersMaestros360PW.js';
import { testPosWebConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Tarifas Aut. Retención - test.hgi360.com (POS > Maestros > impuestos).
// Selectores validados en el navegador el 16-oct-2026. El flujo (crear, buscar, editar, eliminar)
// está en Funciones/HelpersMaestros360.js.
const MAESTRO = {
    maestro: 'Tarifas Aut. Retención',
    grupo: 'impuestos',
    grid: 'gridTarifasCree',
    guardar: 'BtnGuardarTarifaCree_btn',
    campoCodigo: 'txtTarifaCree_Id',
    codigo: '9876',
    crear: [
        { id: 'txtTarifaCree_Descripcion', valor: 'MIDESC123' },
        { id: 'txtTarifaCree_PorTar', valor: '87500' }
    ],
    editar: [
        { id: 'txtTarifaCree_Descripcion', valor: 'MINUEVADESC' },
        { id: 'txtTarifaCree_PorTar', valor: '10278' }
    ],
    validarEditado: 'MINUEVADESC'
};

test.describe('Prueba Tarifa AUT. RETENCION Pos testerp - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPosWebConfig.pagina);
    });

    test('Test Hgi360 - Prueba Tarifa AUT. RETENCIÓN MIERP', async ({ page }) => {
        await ejecutarCrudMaestro(page, testPosWebConfig, MAESTRO);
    });
});
