import { test } from '@playwright/test';
import { ejecutarCrudMaestro } from '../../../../../../Funciones/HelpersMaestros360PW.js';
import { testPosWebConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Ubicaciones - test.hgi360.com (POS > Maestros > localizacion).
// Selectores validados en el navegador el 04-nov-2026. El flujo (crear, buscar, editar, eliminar)
// está en Funciones/HelpersMaestros360.js. Estado viene marcado por defecto: al editar se desmarca.
const MAESTRO = {
    maestro: 'Ubicaciones',
    grupo: 'localizacion',
    grid: 'gridUbicaciones',
    guardar: 'BtnGuardarUbicacion_btn',
    campoCodigo: 'txtUbicacion_Codigo',
    codigo: 'QAUbicacion',
    crear: [
        { id: 'txtUbicacion_Descripcion', valor: 'QaDesc' }
    ],
    editar: [
        { id: 'txtUbicacion_Descripcion', valor: 'nuevadesc' },
        { id: 'txtUbicacion_Estado', tipo: 'check' }
    ],
    validarEditado: 'nuevadesc'
};

test.describe('Prueba Ubicaciones - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPosWebConfig.pagina);
    });

    test('Test Hgi360 - Prueba Ubicaciones CRUD', async ({ page }) => {
        await ejecutarCrudMaestro(page, testPosWebConfig, MAESTRO);
    });
});
