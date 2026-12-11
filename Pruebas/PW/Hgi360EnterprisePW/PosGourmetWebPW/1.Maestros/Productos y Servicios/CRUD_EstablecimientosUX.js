import { test } from '@playwright/test';
import { ejecutarCrudMaestro } from '../../../../../../Funciones/HelpersMaestros360PW.js';
import { testGourmetConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Establecimientos - test.hgi360.com (Maestros). Selectores validados en el navegador el 25-nov-2026 (POS Gourmet).
// En POS Gourmet no hay toast al guardar y algunos grids no se refrescan solos: lo maneja HelpersMaestros360.js.
const MAESTRO = {
    maestro: 'Establecimientos',
    grupo: 'productos',
    grid: 'gridEstablecimientos',
    guardar: 'BtnGuardarEstablecimientosPV_btn',
    campoCodigo: 'txtIdEstablecimientoPV',
    codigo: '999',
    crear: [
        { id: 'txtEstablecimientosPV_Descripcion', valor: 'MiEstablecimientoQA' },
        { id: 'txtEstablecimientosPV_ListaPrecio', tipo: 'lookup', opcion: 'Precio 1' },
        { id: 'chkEstablecimientosPV_ImpresionComanda', tipo: 'check' },
        { id: 'chkEstablecimientosPV_ImpresionPrefactura', tipo: 'check' }
    ],
    editar: [
        { id: 'txtEstablecimientosPV_Descripcion', valor: 'MiNuevoEstablecimientoQA' }
    ],
    validarEditado: 'MiNuevoEstablecimientoQA'
};

test.describe('Prueba Establecimientos - Test Hgi360 Gourmet', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testGourmetConfig.pagina);
    });

    test('Prueba Establecimientos CRUD - Test Hgi360 Gourmet', async ({ page }) => {
        await ejecutarCrudMaestro(page, testGourmetConfig, MAESTRO);
    });
});
