import { test } from '@playwright/test';
import { ejecutarCrudMaestro } from '../../../../../../Funciones/HelpersMaestros360PW.js';
import { testPosWeb8901Config } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Bancos - test.hgi360.com (POS > Maestros > impuestos).
// Selectores validados en el navegador el 16-oct-2026. El flujo (crear, buscar, editar, eliminar)
// está en Funciones/HelpersMaestros360.js.
const MAESTRO = {
    maestro: 'Bancos',
    grupo: 'impuestos',
    grid: 'gridBancos',
    guardar: 'BtnActualizarBanco_btn',
    campoCodigo: 'txtBancos_Codigo',
    codigo: 'QABAN1',
    crear: [
        { id: 'txtBancos_Descripcion', valor: 'midescripcion' },
        { id: 'txtBancos_Consecutivo', valor: '1212' },
        { id: 'txtBancos_Tipo', tipo: 'lookup', opcion: 'Ahorros' },
        { id: 'txtBancos_NroCuenta', valor: '24006124298' },
        { id: 'txtMaestroBancos_EntidadFin', tipo: 'lookup', filtro: '07', opcion: '07 - BANCOLOMBIA' },
        { id: 'txtBancos_Formato', tipo: 'lookup', opcion: 'BancolombiaSAP' }
    ],
    editar: [
        { id: 'txtBancos_Descripcion', valor: 'minuevadescripcion' }
    ],
    validarEditado: 'minuevadescripcion'
};

test.describe('Prueba Banco testerp Pos - Test Hgi360 Standard', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPosWeb8901Config.pagina);
    });

    test('Test Hgi360 Standard - Prueba Banco CRUD', async ({ page }) => {
        await ejecutarCrudMaestro(page, testPosWeb8901Config, MAESTRO);
    });
});
