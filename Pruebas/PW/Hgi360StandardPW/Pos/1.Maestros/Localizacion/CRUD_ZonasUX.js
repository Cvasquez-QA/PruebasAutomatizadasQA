import { test } from '@playwright/test';
import { ejecutarCrudMaestro } from '../../../../../../Funciones/HelpersMaestros360PW.js';
import { testPosWeb8901Config } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Zonas - test.hgi360.com (POS > Maestros > localizacion).
// Selectores validados en el navegador el 16-oct-2026. El flujo (crear, buscar, editar, eliminar)
// está en Funciones/HelpersMaestros360.js.
const MAESTRO = {
    maestro: 'Zonas',
    grupo: 'localizacion',
    grid: 'gridZonas',
    guardar: 'BtnActualizarZona_btn',
    campoCodigo: 'txtZona_Codigo',
    codigo: 'QAZONA',
    crear: [
        { id: 'txtZona_Descripcion', valor: 'DescripcionMiZona' }
    ],
    editar: [
        { id: 'txtZona_Descripcion', valor: 'NuevaDescripcionZona' }
    ],
    validarEditado: 'NuevaDescripcionZona'
};

test.describe('Prueba Zonas testrp admin - Test Hgi360 Standard', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPosWeb8901Config.pagina);
    });

    test('Test Hgi360 Standard - Prueba Zonas miErp CRUD', async ({ page }) => {
        await ejecutarCrudMaestro(page, testPosWeb8901Config, MAESTRO);
    });
});
