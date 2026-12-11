import { test } from '@playwright/test';
import { ejecutarCrudMaestro } from '../../../../../../Funciones/HelpersMaestros360PW.js';
import { testNominaConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Entidades Financieras - test.hgi360.com (Nómina > Maestros > Configuración). Datos de NominaHgi360Legacy.
// Ids del formulario tomados en el navegador el 03-nov-2026. El flujo (crear, buscar, editar, eliminar)
// está en Funciones/HelpersMaestros360.js.
const MAESTRO = {
    maestro: 'EntidadesFin',
    grid: 'gridEntidadesFinancieras',
    guardar: 'BtnActualizarEntidadFinanciera_btn',
    campoCodigo: 'txtIdEntidad',
    codigo: 'mientidad123',
    crear: [
        { id: 'txtEntidadFinanciera_Descripcion', valor: 'midescentidadfin' },
        { id: 'txtEntidadFinanciera_CodigoAch', valor: 'miacn()' },
        { id: 'txtEntidadFinanciera_CodigoAch1', valor: 'miach#' }
    ],
    editar: [
        { id: 'txtEntidadFinanciera_Descripcion', valor: 'minuevadesc' }
    ],
    validarEditado: 'minuevadesc'
};

test.describe('Prueba 7.EntidadesFin Hgi360 Nomina - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testNominaConfig.pagina);
    });

    test('Test Hgi360 - Prueba EntidadesFin CRUD', async ({ page }) => {
        await ejecutarCrudMaestro(page, testNominaConfig, MAESTRO);
    });
});
