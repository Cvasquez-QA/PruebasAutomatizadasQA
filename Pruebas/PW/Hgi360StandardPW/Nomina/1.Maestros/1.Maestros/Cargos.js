import { test } from '@playwright/test';
import { ejecutarCrudMaestro } from '../../../../../../Funciones/HelpersMaestros360PW.js';
import { testNomina8901Config } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Cargos - test.hgi360.com (Nómina > Maestros > Maestros). Datos de NominaHgi360Legacy.
// Ids del formulario tomados en el navegador el 03-nov-2026. El flujo (crear, buscar, editar, eliminar)
// está en Funciones/HelpersMaestros360.js.
const MAESTRO = {
    maestro: 'Cargos',
    grid: 'gridCargos',
    guardar: 'BtnGuardarCargos_btn',
    campoCodigo: 'txtCargos_StrIdCargo',
    codigo: 'MiCargo',
    crear: [
        { id: 'txtCargos_StrNombre', valor: 'CargoNombre' },
        { id: 'txtCargos_TxtFunciones', valor: 'FuncionesCargo' },
        { id: 'txtCargos_TxtPerfil', valor: 'PerfilCargo' }
    ],
    editar: [
        { id: 'txtCargos_StrNombre', valor: 'NuevoCargoNombre' },
        { id: 'txtCargos_TxtFunciones', valor: 'MINUEVADESCRIPCION' }
    ],
    validarEditado: 'NuevoCargoNombre'
};

test.describe('Prueba Cargos Hgi360 Nomina - Test Hgi360 Standard', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testNomina8901Config.pagina);
    });

    test('Test Hgi360 Standard - Prueba Cargos CRUD', async ({ page }) => {
        await ejecutarCrudMaestro(page, testNomina8901Config, MAESTRO);
    });
});
