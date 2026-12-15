import { ejecutarCrudMaestro, prepararNavegador360, limpiarCache360 } from '../../../../../../Funciones/HelpersMaestros360.js';
import { testPosWeb8901Config } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// ParamDoc11 - test.hgi360.com, módulo POS (Maestros > localizacion).
// Selectores validados en el navegador. El flujo (crear, buscar, editar, eliminar)
// está en Funciones/HelpersMaestros360.js.
// En POS el parámetro de documentos 1 se llama ParamDoc11 en el menú.
const MAESTRO = {
    maestro: 'Parametro Doc 1' /* nombre en el menú de HGI360 Standard (8901) */,
    grupo: 'localizacion',
    grid: 'gridDocParametro1',
    guardar: 'BtnGuardarDocParametro1_btn',
    campoCodigo: 'txtDocParametro1_StrIdCodigo',
    codigo: 'QAPD1',
    crear: [
        { id: 'txtDocParametro1_StrDescripcion', valor: 'descParametro1' }
    ],
    editar: [
        { id: 'txtDocParametro1_StrDescripcion', valor: 'NuevaDescParametro1' }
    ],
    validarEditado: 'NuevaDescParametro1'
};

fixture `Prueba ParametroDoc1 testerp Pos - Test Hgi360 Standard`
    .page(testPosWeb8901Config.pagina)
    .beforeEach(async t => {
        await prepararNavegador360(t, testPosWeb8901Config.pagina);
    })
    .afterEach(async t => {
        await limpiarCache360(t);
    });

test('Test Hgi360 Standard - Prueba ParametroDoc1 CRUD miErp', async t => {
    await ejecutarCrudMaestro(t, testPosWeb8901Config, MAESTRO);
});
