import { test } from '@playwright/test';
import { ejecutarCrudMaestro } from '../../../../../../Funciones/HelpersMaestros360PW.js';
import { testAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Parametro Documento 1 - test.hgi360.com (Maestros). Selectores validados en el navegador el 25-nov-2026 (POS Gourmet).
// En POS Gourmet no hay toast al guardar y algunos grids no se refrescan solos: lo maneja HelpersMaestros360.js.
// 14-dic-2026: portada desde la versión TestCafe (no existía en Playwright).
// El nombre del menú (ParamDoc11) lo deja Config_ParametroProducto.js.
const MAESTRO = {
    maestro: 'ParamDoc11', // nombre del parámetro de documento 1 en el menú de Administrativo (en POS Gourmet es 'DocParQA2')
    grupo: 'localizacion',
    grid: 'gridDocParametro1',
    guardar: 'BtnGuardarDocParametro1_btn',
    campoCodigo: 'txtDocParametro1_StrIdCodigo',
    codigo: 'QADOC1',
    crear: [
        { id: 'txtDocParametro1_StrDescripcion', valor: 'MiDescDocParQA' }
    ],
    editar: [
        { id: 'txtDocParametro1_StrDescripcion', valor: 'MiNuevaDescDocParQA' }
    ],
    validarEditado: 'MiNuevaDescDocParQA'
};

test.describe('Prueba Parametro Documento 1 - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('Prueba Parametro Documento 1 CRUD - Test Hgi360', async ({ page }) => {
        await ejecutarCrudMaestro(page, testAdminConfig, MAESTRO);
    });
});
