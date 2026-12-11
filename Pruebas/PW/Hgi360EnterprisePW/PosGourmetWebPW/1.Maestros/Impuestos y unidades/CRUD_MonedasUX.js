import { test } from '@playwright/test';
import { ejecutarCrudMaestro } from '../../../../../../Funciones/HelpersMaestros360PW.js';
import { testGourmetConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Monedas - test.hgi360.com (Maestros). Selectores validados en el navegador el 25-nov-2026 (POS Gourmet).
// En POS Gourmet no hay toast al guardar y algunos grids no se refrescan solos: lo maneja HelpersMaestros360.js.
const MAESTRO = {
    maestro: 'Monedas',
    grupo: 'impuestos',
    grid: 'gridMonedas',
    guardar: 'BtnGuardarMoneda_btn',
    campoCodigo: 'txtMoneda_Id',
    codigo: 'QAMON1',
    crear: [
        { id: 'txtMoneda_Descripcion', valor: 'MiMonedaQA' },
        { id: 'txtMoneda_CodigoFE_ISO', tipo: 'lookup', opcion: /^AED - / }
    ],
    editar: [
        { id: 'txtMoneda_Descripcion', valor: 'MiNuevaMonedaQA' }
    ],
    validarEditado: 'MiNuevaMonedaQA'
};

test.describe('Prueba Monedas - Test Hgi360 Gourmet', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testGourmetConfig.pagina);
    });

    test('Prueba Monedas CRUD - Test Hgi360 Gourmet', async ({ page }) => {
        await ejecutarCrudMaestro(page, testGourmetConfig, MAESTRO);
    });
});
