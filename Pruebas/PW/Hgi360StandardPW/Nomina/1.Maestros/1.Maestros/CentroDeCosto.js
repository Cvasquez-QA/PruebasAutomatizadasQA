import { test } from '@playwright/test';
import { ejecutarCrudMaestro } from '../../../../../../Funciones/HelpersMaestros360PW.js';
import { testNomina8901Config } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Centro de Costo - test.hgi360.com (Nómina > Maestros > Maestros). Datos de NominaHgi360Legacy.
// Ids del formulario tomados en el navegador el 03-nov-2026. El flujo (crear, buscar, editar, eliminar)
// está en Funciones/HelpersMaestros360.js.
const MAESTRO = {
    maestro: 'Centro de Costo',
    grid: 'gridCentrosCostos',
    guardar: 'BtnActualizarCentroCosto_btn',
    campoCodigo: 'txtCentroCosto_Codigo',
    codigo: 'MiCentroCosto',
    crear: [
        { id: 'txtCentroCosto_Descripcion', valor: 'MIDESCRIPCION' },
        { id: 'txtCentroCosto_Estado', tipo: 'check' }
    ],
    editar: [
        { id: 'txtCentroCosto_Descripcion', valor: 'MINUEVADESCRIPCION' }
    ],
    validarEditado: 'MINUEVADESCRIPCION'
};

test.describe('Prueba CentroDeCosto Hgi360 Nomina - Test Hgi360 Standard', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testNomina8901Config.pagina);
    });

    test('Test Hgi360 Standard - Prueba CENTRO DE COSTO CRUD', async ({ page }) => {
        await ejecutarCrudMaestro(page, testNomina8901Config, MAESTRO);
    });
});
