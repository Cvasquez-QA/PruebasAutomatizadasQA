import { test } from '@playwright/test';
import { ejecutarCrudMaestro } from '../../../../../../Funciones/HelpersMaestros360PW.js';
import { testPosWebConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Denominaciones - test.hgi360.com, módulo POS (Maestros > impuestos).
// Selectores validados en el navegador. El flujo (crear, buscar, editar, eliminar)
// está en Funciones/HelpersMaestros360.js.
const MAESTRO = {
    maestro: 'Denominaciones',
    grupo: 'impuestos',
    grid: 'gridDenominaciones',
    guardar: 'BtnGuardarDenominaciones_btn',
    campoCodigo: 'txtDenominaciones_StrIdDenominacion',
    codigo: 'QADEN1',
    crear: [
        { id: 'txtDenominaciones_StrDescripcion', valor: 'descDenominacion' },
        { id: 'txtDenominaciones_IntValor', valor: '50000' }
    ],
    editar: [
        { id: 'txtDenominaciones_StrDescripcion', valor: 'nuevaDescDenominacion' }
    ],
    validarEditado: 'nuevaDescDenominacion'
};

test.describe('Prueba Denominaciones testERP Pos - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPosWebConfig.pagina);
    });

    test('Test Hgi360 - Prueba Denominaciones CRUD mierp', async ({ page }) => {
        await ejecutarCrudMaestro(page, testPosWebConfig, MAESTRO);
    });
});
