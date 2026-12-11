import { test } from '@playwright/test';
import { ejecutarCrudMaestro } from '../../../../../../Funciones/HelpersMaestros360PW.js';
import { testGourmetConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Zonas - test.hgi360.com (Maestros > localizacion).
// Selectores validados en el navegador el 16-oct-2026. El flujo (crear, buscar, editar, eliminar)
// está en Funciones/HelpersMaestros360PW.js.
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

test.describe('Prueba Zonas - Test Hgi360 Gourmet', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testGourmetConfig.pagina);
    });

    test('Prueba Zonas Test Hgi360 CRUD - Test Hgi360 Gourmet', async ({ page }) => {
        await ejecutarCrudMaestro(page, testGourmetConfig, MAESTRO);
    });
});
