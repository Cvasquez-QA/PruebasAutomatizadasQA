import { test } from '@playwright/test';
import { ejecutarCrudMaestro } from '../../../../../../Funciones/HelpersMaestros360PW.js';
import { testNomina8901Config } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Formas de Pago - test.hgi360.com (Nómina > Maestros > Configuración). Datos de NominaHgi360Legacy.
// Ids del formulario tomados en el navegador el 03-nov-2026. El flujo (crear, buscar, editar, eliminar)
// está en Funciones/HelpersMaestros360.js.
const MAESTRO = {
    maestro: 'FormasPago',
    grid: 'gridFormasPago',
    guardar: 'BtnGuardarFormaPago_btn',
    campoCodigo: 'txtFormaPago_Id',
    codigo: '3277',
    crear: [
        { id: 'txtFormaPago_Descripcion', valor: 'descformapago' },
        { id: 'txtFormaPago_Grupo', tipo: 'lookup', opcion: 'Efectivo' },
        { id: 'txt_lista_FormaPagoFPagoDian', tipo: 'lookup', filtro: 'Acuerdo', opcion: 'Acuerdo mutuo' },
        { id: 'FormasPago_Banco', tipo: 'lookup', opcion: '0 - GENERAL' },
        { id: 'txtFormaPago_Consulta', tipo: 'check' }
    ],
    editar: [
        { id: 'txtFormaPago_Descripcion', valor: 'minuevadescripcionformadepago' }
    ],
    validarEditado: 'minuevadescripcionformadepago'
};

test.describe('Prueba 6.FormasPago Hgi360 Nomina - Test Hgi360 Standard', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testNomina8901Config.pagina);
    });

    test('Test Hgi360 Standard - Prueba FormasPago CRUD', async ({ page }) => {
        await ejecutarCrudMaestro(page, testNomina8901Config, MAESTRO);
    });
});
