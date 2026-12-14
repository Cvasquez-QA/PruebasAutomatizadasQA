import { test } from '@playwright/test';
import { ejecutarCrudMaestro } from '../../../../../../Funciones/HelpersMaestros360PW.js';
import { testAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Ubicaciones - test.hgi360.com (Maestros > localizacion).
// Selectores validados en el navegador el 04-nov-2026. El flujo (crear, buscar, editar, eliminar)
// está en Funciones/HelpersMaestros360PW.js. Estado viene marcado por defecto: al editar se desmarca.
// 14-dic-2026: portada desde la versión TestCafe (no existía en Playwright).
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
        await page.goto(testAdminConfig.pagina);
    });

    test('Prueba Ubicaciones Test Hgi360 CRUD - Test Hgi360', async ({ page }) => {
        await ejecutarCrudMaestro(page, testAdminConfig, MAESTRO);
    });
});
