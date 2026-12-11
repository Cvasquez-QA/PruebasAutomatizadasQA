import { ejecutarCrudMaestro, prepararNavegador360, limpiarCache360 } from '../../../../../../Funciones/HelpersMaestros360.js';
import { testAdmin8901Config } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Actividades Eco - test.hgi360.com (Maestros > terceros).
// Selectores validados en el navegador el 16-oct-2026. El flujo (crear, buscar, editar, eliminar)
// está en Funciones/HelpersMaestros360.js.
const MAESTRO = {
    maestro: 'Actividades Eco',
    grupo: 'terceros',
    grid: 'gridActividadesEconomicas',
    guardar: 'BtnGuardarActividadEconomica_btn',
    campoCodigo: 'txtActividadEconomica_Id',
    codigo: 'QAACT1',
    crear: [
        { id: 'txtActividadEconomica_Descripcion', valor: 'descActividadEco' }
    ],
    editar: [
        { id: 'txtActividadEconomica_Descripcion', valor: 'nuevaDescActividadEco' }
    ],
    validarEditado: 'nuevaDescActividadEco'
};

fixture `Prueba ActividadesEco - Test Hgi360 Standard`
    .page(testAdmin8901Config.pagina)
    .beforeEach(async t => {
        await prepararNavegador360(t, testAdmin8901Config.pagina);
    })
    .afterEach(async t => {
        await limpiarCache360(t);
    });

test('Prueba CRUD ActividadesEco Test Hgi360 Standard - Test Hgi360 Standard', async t => {
    await ejecutarCrudMaestro(t, testAdmin8901Config, MAESTRO);
});
