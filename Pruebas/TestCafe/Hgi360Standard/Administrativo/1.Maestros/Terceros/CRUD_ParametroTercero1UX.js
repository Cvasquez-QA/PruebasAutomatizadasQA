import { ejecutarCrudMaestro, prepararNavegador360, limpiarCache360 } from '../../../../../../Funciones/HelpersMaestros360.js';
import { testAdmin8901Config } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// PT11 - test.hgi360.com (Maestros > terceros).
// Selectores validados en el navegador el 16-oct-2026. El flujo (crear, buscar, editar, eliminar)
// está en Funciones/HelpersMaestros360.js.
// El nombre del menú (PT11) es el configurado en Herramientas > Parámetros > Parámetros.
const MAESTRO = {
    maestro: 'PT1 ADMIN' /* nombre en el menú de HGI360 Standard (8901) */,
    grupo: 'terceros',
    grid: 'gridTerParametro1',
    guardar: 'BtnGuardarTerParametro1_btn',
    campoCodigo: 'txtTerParametro1_StrIdParametro',
    codigo: 'QAPT1',
    crear: [
        { id: 'txtTerParametro1_StrDescripcion', valor: 'MIDESCRIPCION' }
    ],
    editar: [
        { id: 'txtTerParametro1_StrDescripcion', valor: 'MINUEVADESCRIPCION' }
    ],
    validarEditado: 'MINUEVADESCRIPCION'
};

fixture `CRUD_ParametroTercero1UX - Test Hgi360 Standard`
    .page(testAdmin8901Config.pagina)
    .beforeEach(async t => {
        await prepararNavegador360(t, testAdmin8901Config.pagina);
    })
    .afterEach(async t => {
        await limpiarCache360(t);
    });

test('Prueba PARAMETRO TERCERO 1 testerp CRUD - Test Hgi360 Standard', async t => {
    await ejecutarCrudMaestro(t, testAdmin8901Config, MAESTRO);
});
