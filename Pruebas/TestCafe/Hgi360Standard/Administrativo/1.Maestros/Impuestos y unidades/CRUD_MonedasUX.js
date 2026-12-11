import { ejecutarCrudMaestro, prepararNavegador360, limpiarCache360 } from '../../../../../../Funciones/HelpersMaestros360.js';
import { testAdmin8901Config } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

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

fixture `Prueba Monedas - Test Hgi360 Standard`
    .page(testAdmin8901Config.pagina)
    .beforeEach(async t => {
        await prepararNavegador360(t, testAdmin8901Config.pagina);
    })
    .afterEach(async t => {
        await limpiarCache360(t);
    });

test('Prueba Monedas CRUD - Test Hgi360 Standard', async t => {
    await ejecutarCrudMaestro(t, testAdmin8901Config, MAESTRO);
});
