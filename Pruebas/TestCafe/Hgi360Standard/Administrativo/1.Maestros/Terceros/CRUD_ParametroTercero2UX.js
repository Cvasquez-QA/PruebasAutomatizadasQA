import { ejecutarCrudMaestro, prepararNavegador360, limpiarCache360 } from '../../../../../../Funciones/HelpersMaestros360.js';
import { testAdmin8901Config } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// PT22 - test.hgi360.com (Maestros > terceros).
// Selectores validados en el navegador el 16-oct-2026. El flujo (crear, buscar, editar, eliminar)
// está en Funciones/HelpersMaestros360.js.
// El nombre del menú (PT22) es el configurado en Herramientas > Parámetros > Parámetros.
const MAESTRO = {
    maestro: 'PT2 ADMIN' /* nombre en el menú de HGI360 Standard (8901) */,
    grupo: 'terceros',
    grid: 'gridTerParametro2',
    guardar: 'BtnGuardarTerParametro2_btn',
    campoCodigo: 'txtTerParametro2_StrIdParametro',
    codigo: 'QAPT2',
    crear: [
        { id: 'txtTerParametro2_StrDescripcion', valor: 'MIDESCRIPCION' }
    ],
    editar: [
        { id: 'txtTerParametro2_StrDescripcion', valor: 'MINUEVADESCRIPCION' }
    ],
    validarEditado: 'MINUEVADESCRIPCION'
};

fixture `Prueba CRUD_ParametroTercero2UX`
    .page(testAdmin8901Config.pagina)
    .beforeEach(async t => {
        await prepararNavegador360(t, testAdmin8901Config.pagina);
    })
    .afterEach(async t => {
        await limpiarCache360(t);
    });

test('Prueba CRUD_ParametroTercero2UX - Test Hgi360 Standard', async t => {
    await ejecutarCrudMaestro(t, testAdmin8901Config, MAESTRO);
});
