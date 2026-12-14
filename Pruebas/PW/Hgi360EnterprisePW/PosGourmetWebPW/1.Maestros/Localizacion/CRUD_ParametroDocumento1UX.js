import { test } from '@playwright/test';
import { ejecutarCrudMaestro } from '../../../../../../Funciones/HelpersMaestros360PW.js';
import { testGourmetConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Parametro Documento 1 - test.hgi360.com (Maestros). Selectores validados en el navegador el 25-nov-2026 (POS Gourmet).
// En POS Gourmet no hay toast al guardar y algunos grids no se refrescan solos: lo maneja HelpersMaestros360.js.
const MAESTRO = {
    maestro: 'ParamDoc11', // nombre del parámetro de documento 1 (Parámetros > Parámetros lo deja en ParamDoc11, 14-dic-2026)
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

test.describe('Prueba Parametro Documento 1 - Test Hgi360 Gourmet', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testGourmetConfig.pagina);
    });

    test('Prueba Parametro Documento 1 CRUD - Test Hgi360 Gourmet', async ({ page }) => {
        await ejecutarCrudMaestro(page, testGourmetConfig, MAESTRO);
    });
});
