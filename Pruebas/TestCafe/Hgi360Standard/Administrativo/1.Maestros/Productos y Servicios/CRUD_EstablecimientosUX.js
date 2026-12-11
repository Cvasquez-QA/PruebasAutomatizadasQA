import { ejecutarCrudMaestro, prepararNavegador360, limpiarCache360 } from '../../../../../../Funciones/HelpersMaestros360.js';
import { testAdmin8901Config } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Establecimientos - test.hgi360.com (Maestros). Selectores validados en el navegador el 25-nov-2026 (POS Gourmet).
// En POS Gourmet no hay toast al guardar y algunos grids no se refrescan solos: lo maneja HelpersMaestros360.js.
const MAESTRO = {
    maestro: 'Establecimientos',
    grupo: 'productos',
    grid: 'gridEstablecimientos',
    guardar: 'BtnGuardarEstablecimientosPV_btn',
    campoCodigo: 'txtIdEstablecimientoPV',
    codigo: '999',
    crear: [
        { id: 'txtEstablecimientosPV_Descripcion', valor: 'MiEstablecimientoQA' },
        { id: 'txtEstablecimientosPV_ListaPrecio', tipo: 'lookup', opcion: 'Precio 1' },
        { id: 'chkEstablecimientosPV_ImpresionComanda', tipo: 'check' },
        { id: 'chkEstablecimientosPV_ImpresionPrefactura', tipo: 'check' }
    ],
    editar: [
        { id: 'txtEstablecimientosPV_Descripcion', valor: 'MiNuevoEstablecimientoQA' }
    ],
    validarEditado: 'MiNuevoEstablecimientoQA'
};

fixture `Prueba Establecimientos - Test Hgi360 Standard`
    .page(testAdmin8901Config.pagina)
    .beforeEach(async t => {
        await prepararNavegador360(t, testAdmin8901Config.pagina);
    })
    .afterEach(async t => {
        await limpiarCache360(t);
    });

test('Prueba Establecimientos CRUD - Test Hgi360 Standard', async t => {
    await ejecutarCrudMaestro(t, testAdmin8901Config, MAESTRO);
});
