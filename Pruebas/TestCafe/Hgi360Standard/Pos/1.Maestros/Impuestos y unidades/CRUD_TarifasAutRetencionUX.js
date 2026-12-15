import { ejecutarCrudMaestro, prepararNavegador360, limpiarCache360 } from '../../../../../../Funciones/HelpersMaestros360.js';
import { testPosWeb8901Config } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Tarifas Aut. Retención - test.hgi360.com (POS > Maestros > impuestos).
// Selectores validados en el navegador el 16-oct-2026. El flujo (crear, buscar, editar, eliminar)
// está en Funciones/HelpersMaestros360.js.
const MAESTRO = {
    maestro: 'Tarifas Aut. Retención',
    grupo: 'impuestos',
    grid: 'gridTarifasCree',
    guardar: 'BtnGuardarTarifaCree_btn',
    campoCodigo: 'txtTarifaCree_Id',
    codigo: '9876',
    crear: [
        { id: 'txtTarifaCree_Descripcion', valor: 'MIDESC123' },
        { id: 'txtTarifaCree_PorTar', valor: '87500' }
    ],
    editar: [
        { id: 'txtTarifaCree_Descripcion', valor: 'MINUEVADESC' },
        { id: 'txtTarifaCree_PorTar', valor: '10278' }
    ],
    validarEditado: 'MINUEVADESC'
};

fixture `Prueba Tarifa AUT. RETENCION Pos testerp - Test Hgi360 Standard`
    .page(testPosWeb8901Config.pagina)
    .beforeEach(async t => {
        await prepararNavegador360(t, testPosWeb8901Config.pagina);
    })
    .afterEach(async t => {
        await limpiarCache360(t);
    });

test('Test Hgi360 Standard - Prueba Tarifa AUT. RETENCIÓN MIERP', async t => {
    await ejecutarCrudMaestro(t, testPosWeb8901Config, MAESTRO);
});
