import { test } from '@playwright/test';
import { ejecutarCrudMaestro } from '../../../../../../Funciones/HelpersMaestros360PW.js';
import { testPosWeb8901Config } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Formas de Pago - test.hgi360.com (POS > Maestros > impuestos).
// Selectores validados en el navegador el 16-oct-2026. El flujo (crear, buscar, editar, eliminar)
// está en Funciones/HelpersMaestros360.js.
const MAESTRO = {
    maestro: 'Formas de Pago',
    grupo: 'impuestos',
    grid: 'gridFormasPago',
    guardar: 'BtnGuardarFormaPago_btn',
    campoCodigo: 'txtFormaPago_Id',
    codigo: '3276',
    crear: [
        { id: 'txtFormaPago_Descripcion', valor: 'MiDescripcionFormadepago' },
        { id: 'txtFormaPago_Grupo', tipo: 'lookup', opcion: '6 - Bono' },
        { id: 'txt_lista_FormaPagoFPagoDian', tipo: 'lookup', filtro: 'Bono', opcion: 'Bono' },
        { id: 'FormasPago_Banco', tipo: 'lookup', opcion: '0 - GENERAL' }
    ],
    editar: [
        { id: 'txtFormaPago_Descripcion', valor: 'minuevadescripcionformadepago' },
        { id: 'txtFormaPago_Consulta', tipo: 'check' }
    ],
    validarEditado: 'minuevadescripcionformadepago'
};

test.describe('Prueba Formas de Pago testERP Pos - Test Hgi360 Standard', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPosWeb8901Config.pagina);
    });

    test('Test Hgi360 Standard - Prueba Formas de Pago mierp CRUD', async ({ page }) => {
        await ejecutarCrudMaestro(page, testPosWeb8901Config, MAESTRO);
    });
});
