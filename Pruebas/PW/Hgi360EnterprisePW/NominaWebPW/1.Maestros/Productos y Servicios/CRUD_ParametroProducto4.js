import { test } from '@playwright/test';
import { ejecutarCrudMaestro } from '../../../../../../Funciones/HelpersMaestros360PW.js';
import { testNominaConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Parametro44 - test.hgi360.com (Maestros > productos).
// Selectores validados en el navegador el 16-oct-2026. El flujo (crear, buscar, editar, eliminar)
// está en Funciones/HelpersMaestros360PW.js.
// El nombre del menú (Parametro44) es el configurado en Herramientas > Parámetros > Parámetros.
const MAESTRO = {
    maestro: 'Parametro44',
    grupo: 'productos',
    grid: 'gridProdParametro4',
    guardar: 'BtnGuardarProdParametro4_btn',
    campoCodigo: 'txtProdParametro4_Id',
    codigo: 'QAPP4',
    crear: [
        { id: 'txtProdParametro4_Descripcion', valor: 'descEdicion' }
    ],
    editar: [
        { id: 'txtProdParametro4_Descripcion', valor: 'nuevaDescEdicion' }
    ],
    validarEditado: 'nuevaDescEdicion'
};

test.describe('Prueba CRUD_ParametroProducto4', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testNominaConfig.pagina);
    });

    test('Prueba CRUD_ParametroProducto4 - Test Hgi360', async ({ page }) => {
        await ejecutarCrudMaestro(page, testNominaConfig, MAESTRO);
    });
});
