import { test } from '@playwright/test';
import { ejecutarCrudMaestro } from '../../../../../../Funciones/HelpersMaestros360PW.js';
import { testNomina8901Config } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// SubCentro de Costo - test.hgi360.com (Nómina > Maestros > Maestros). Datos de NominaHgi360Legacy.
// Ids del formulario tomados en el navegador el 03-nov-2026. El flujo (crear, buscar, editar, eliminar)
// está en Funciones/HelpersMaestros360.js.
const MAESTRO = {
    maestro: 'SubCentro de Costo',
    grid: 'gridSubCentrosCostos',
    guardar: 'BtnActualizarSubCentroCosto_btn',
    campoCodigo: 'txtSubCentroCosto_Codigo',
    codigo: 'MiSubCC',
    crear: [
        { id: 'txtSubCentroCosto_Descripcion', valor: 'MIDESCRIPCION' },
        { id: 'txtSubCentroCosto_Estado', tipo: 'check' }
    ],
    editar: [
        { id: 'txtSubCentroCosto_Descripcion', valor: 'MINUEVADESCRIPCION' }
    ],
    validarEditado: 'MINUEVADESCRIPCION'
};

test.describe('Prueba SubCentroDeCosto Hgi360 Nomina - Test Hgi360 Standard', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testNomina8901Config.pagina);
    });

    test('Test Hgi360 Standard - Prueba SUBCENTRO DE COSTO CRUD', async ({ page }) => {
        await ejecutarCrudMaestro(page, testNomina8901Config, MAESTRO);
    });
});
