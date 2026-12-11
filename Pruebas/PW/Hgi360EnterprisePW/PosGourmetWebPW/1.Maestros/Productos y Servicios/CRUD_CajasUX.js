import { test } from '@playwright/test';
import { ejecutarCrudMaestro } from '../../../../../../Funciones/HelpersMaestros360PW.js';
import { testGourmetConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Cajas - test.hgi360.com (Maestros). Selectores validados en el navegador el 25-nov-2026 (POS Gourmet).
// En POS Gourmet no hay toast al guardar y algunos grids no se refrescan solos: lo maneja HelpersMaestros360.js.
const MAESTRO = {
    maestro: 'Cajas',
    grupo: 'productos',
    grid: 'gridCajas',
    guardar: 'BtnGuardarCajas_btn',
    campoCodigo: 'txtCajas_StrIdCaja',
    codigo: 'QACAJ1',
    crear: [
        { id: 'txtCajas_StrDescripcion', valor: 'MiCajaQA' },
        { id: 'txtCajas_IntTopeRetiro', valor: 100000 },
        { id: 'txtCajas_IntValorTope', valor: 500000 },
        { id: 'txtCajas_IntActiva', tipo: 'check' },
        { id: 'txtCajas_IntPermiteCierreSaldo', tipo: 'check' },
        { id: 'tabs_Cajas_InfoPOSE', tipo: 'pestana' },
        { id: 'txtCajas_StrPlacaCaja', valor: 'PLACAQA1' },
        { id: 'txtCajas_StrUbicacionCaja', valor: 'UbicacionQA' },
        { id: 'txtCajas_StrTipoCaja', valor: 'TipoQA' }
    ],
    editar: [
        { id: 'txtCajas_StrDescripcion', valor: 'MiNuevaCajaQA' }
    ],
    validarEditado: 'MiNuevaCajaQA'
};

test.describe('Prueba Cajas - Test Hgi360 Gourmet', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testGourmetConfig.pagina);
    });

    test('Prueba Cajas CRUD - Test Hgi360 Gourmet', async ({ page }) => {
        await ejecutarCrudMaestro(page, testGourmetConfig, MAESTRO);
    });
});
