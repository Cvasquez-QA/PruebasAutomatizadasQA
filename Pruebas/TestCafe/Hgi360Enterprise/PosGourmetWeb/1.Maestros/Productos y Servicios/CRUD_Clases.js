import { ejecutarCrudMaestro, prepararNavegador360, limpiarCache360 } from '../../../../../../Funciones/HelpersMaestros360.js';
import { testGourmetConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Clases - test.hgi360.com (Maestros > productos).
// Selectores validados en el navegador el 16-oct-2026. El flujo (crear, buscar, editar, eliminar)
// está en Funciones/HelpersMaestros360.js.
const MAESTRO = {
    maestro: 'Clases',
    grupo: 'productos',
    grid: 'gridClases',
    guardar: 'BtnActualizarClases_btn',
    campoCodigo: 'txtStrIdClase',
    codigo: 'QACLA1',
    crear: [
        { id: 'txtClase_Descripcion', valor: 'MiDescripcionClase' },
        { id: 'txtClases_IntTipo', tipo: 'lookup', opcion: 'Productos' },
        { id: 'txtClases_StrConcepto', tipo: 'lookup', filtro: 'GENERAL', opcion: '0 - GENERAL' },
        { id: 'txtMaestroClases_Cuenta', tipo: 'lookup', opcion: '0 - Cuenta Inicial' },
        { id: 'txtMaestroClases_Banco', tipo: 'lookup', opcion: '0 - GENERAL' },
        { id: 'txtMaestroClases_BancoTCredito', tipo: 'lookup', opcion: '0 - GENERAL' }
    ],
    editar: [
        { id: 'txtClase_Descripcion', valor: 'MiNuevaDescripciónClase' }
    ],
    validarEditado: 'MiNuevaDescripciónClase'
};

fixture `Prueba Clases - Test Hgi360 Gourmet`
    .page(testGourmetConfig.pagina)
    .beforeEach(async t => {
        await prepararNavegador360(t, testGourmetConfig.pagina);
    })
    .afterEach(async t => {
        await limpiarCache360(t);
    });

test('Prueba Clases Completo Test Hgi360 - Test Hgi360 Gourmet', async t => {
    await ejecutarCrudMaestro(t, testGourmetConfig, MAESTRO);
});
