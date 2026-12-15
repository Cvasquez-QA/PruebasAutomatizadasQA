import { ejecutarCrudMaestro, prepararNavegador360, limpiarCache360 } from '../../../../../../Funciones/HelpersMaestros360.js';
import { testPosWeb8901Config } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Parametro11 - test.hgi360.com (POS > Maestros > productos).
// Selectores validados en el navegador el 16-oct-2026. El flujo (crear, buscar, editar, eliminar)
// está en Funciones/HelpersMaestros360.js.
// El nombre del menú (Parametro11) es el configurado en Herramientas > Parámetros > Parámetros.
const MAESTRO = {
    maestro: 'PP1 ADMIN' /* nombre en el menú de HGI360 Standard (8901) */,
    grupo: 'productos',
    grid: 'gridProdParametro1',
    guardar: 'BtnGuardarProdParametro1_btn',
    campoCodigo: 'txtProdParametro1_ID',
    codigo: 'QAPP1',
    crear: [
        { id: 'txtProdParametro1_Descripcion', valor: 'descEdicion' }
    ],
    editar: [
        { id: 'txtProdParametro1_Descripcion', valor: 'nuevaDescEdicion' }
    ],
    validarEditado: 'nuevaDescEdicion'
};

fixture `CRUD_ParametroProducto1 - Test Hgi360 Standard`
    .page(testPosWeb8901Config.pagina)
    .beforeEach(async t => {
        await prepararNavegador360(t, testPosWeb8901Config.pagina);
    })
    .afterEach(async t => {
        await limpiarCache360(t);
    });

test('Prueba CRUD ParametroProd1 miERP - Test Hgi360 Standard', async t => {
    await ejecutarCrudMaestro(t, testPosWeb8901Config, MAESTRO);
});
