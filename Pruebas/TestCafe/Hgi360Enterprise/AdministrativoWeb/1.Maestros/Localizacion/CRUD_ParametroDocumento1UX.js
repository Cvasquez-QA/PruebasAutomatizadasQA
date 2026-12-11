import { ejecutarCrudMaestro, prepararNavegador360, limpiarCache360 } from '../../../../../../Funciones/HelpersMaestros360.js';
import { testAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Parametro Documento 1 - test.hgi360.com (Maestros). Selectores validados en el navegador el 25-nov-2026 (POS Gourmet).
// En POS Gourmet no hay toast al guardar y algunos grids no se refrescan solos: lo maneja HelpersMaestros360.js.
const MAESTRO = {
    maestro: 'ParamDoc11', // nombre del parámetro de documento 1 en el menú de Administrativo (en POS Gourmet es 'DocParQA2')
    grupo: 'localizacion',
    grid: 'gridDocParametro1',
    guardar: 'BtnGuardarDocParametro1_btn',
    campoCodigo: 'txtDocParametro1_StrIdCodigo',
    codigo: 'QADOC1',
    crear: [
        { id: 'txtDocParametro1_StrDescripcion', valor: 'MiDescDocParQA' }
    ],
    editar: [
        { id: 'txtDocParametro1_StrDescripcion', valor: 'MiNuevaDescDocParQA' }
    ],
    validarEditado: 'MiNuevaDescDocParQA'
};

fixture `Prueba Parametro Documento 1 - Test Hgi360`
    .page(testAdminConfig.pagina)
    .beforeEach(async t => {
        await prepararNavegador360(t, testAdminConfig.pagina);
    })
    .afterEach(async t => {
        await limpiarCache360(t);
    });

test('Prueba Parametro Documento 1 CRUD - Test Hgi360', async t => {
    await ejecutarCrudMaestro(t, testAdminConfig, MAESTRO);
});
