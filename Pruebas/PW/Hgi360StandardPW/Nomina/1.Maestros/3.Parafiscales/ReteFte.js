import { test } from '@playwright/test';
import { ejecutarCrudMaestro } from '../../../../../../Funciones/HelpersMaestros360PW.js';
import { testNomina8901Config } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// ReteFte - test.hgi360.com (Nómina > Maestros > Parafiscales). Datos de NominaHgi360Legacy.
// Ids del formulario tomados en el navegador el 03-nov-2026. El flujo (crear, buscar, editar, eliminar)
// está en Funciones/HelpersMaestros360.js.
const MAESTRO = {
    maestro: 'ReteFte',
    grid: 'gridNomReteFte',
    guardar: 'BtnGuardarNomReteFte_btn',
    campoCodigo: 'txtReteFte_Codigo',
    codigo: 'MiReteFte',
    crear: [
        { id: 'txtReteFte_Descripcion', valor: 'DescripcionReteFte' },
        { id: 'txtReteFte_DesdeUvt', valor: '1' },
        { id: 'txtReteFte_HastaUvt', valor: '95' },
        { id: 'txtReteFte_Porcentaje', valor: '10' },
        { id: 'txtReteFte_UvtsSumados', valor: '2' },
        { id: 'txtReteFte_UvtsRestados', valor: '3' }
    ],
    editar: [
        { id: 'txtReteFte_Descripcion', valor: 'MINUEVADESCRIPCIONRETEFTE' }
    ],
    validarEditado: 'MINUEVADESCRIPCIONRETEFTE'
};

test.describe('Prueba ReteFte Hgi360 Nomina - Test Hgi360 Standard', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testNomina8901Config.pagina);
    });

    test('Test Hgi360 Standard - Prueba ReteFte CRUD', async ({ page }) => {
        await ejecutarCrudMaestro(page, testNomina8901Config, MAESTRO);
    });
});
