import { ejecutarCrudMaestro, prepararNavegador360, limpiarCache360 } from '../../../../../../Funciones/HelpersMaestros360.js';
import { testPosWebConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Tallas - test.hgi360.com (POS > Maestros > Productos y/o Servicios).
// Selectores validados en el navegador el 03-nov-2026. El flujo (crear, buscar, editar, eliminar)
// está en Funciones/HelpersMaestros360.js.
const MAESTRO = {
    maestro: 'Tallas',
    grupo: 'productos',
    grid: 'gridTallas',
    guardar: 'BtnGuardarTallas_btn',
    campoCodigo: 'txtTallas_StrIdTalla',
    codigo: 'QATAL1',
    crear: [
        { id: 'txtTallas_StrDescripcion', valor: 'descTalla' },
        { id: 'txtTallas_IntOrden', valor: '87' }
    ],
    editar: [
        { id: 'txtTallas_StrDescripcion', valor: 'nuevaDescTalla' },
        { id: 'txtTallas_IntOrden', valor: '5' }
    ],
    validarEditado: 'nuevaDescTalla'
};

fixture `CRUD_Tallas - Test Hgi360`
    .page(testPosWebConfig.pagina)
    .beforeEach(async t => {
        await prepararNavegador360(t, testPosWebConfig.pagina);
    })
    .afterEach(async t => {
        await limpiarCache360(t);
    });

test('Prueba CRUD Tallas POS - Test Hgi360', async t => {
    await ejecutarCrudMaestro(t, testPosWebConfig, MAESTRO);
});
