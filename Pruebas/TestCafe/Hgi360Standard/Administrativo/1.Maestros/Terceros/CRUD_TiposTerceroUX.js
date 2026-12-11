import { ejecutarCrudMaestro, prepararNavegador360, limpiarCache360 } from '../../../../../../Funciones/HelpersMaestros360.js';
import { testAdmin8901Config } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Tipos Tercero - test.hgi360.com (Maestros > terceros).
// Selectores validados en el navegador el 16-oct-2026. El flujo (crear, buscar, editar, eliminar)
// está en Funciones/HelpersMaestros360.js.
const MAESTRO = {
    maestro: 'Tipos Tercero',
    grupo: 'terceros',
    grid: 'gridTiposTerceros',
    guardar: 'BtnGuardarTipoTerceros_btn',
    campoCodigo: 'txtIntIdTipoTercero',
    codigo: 'QATT1',
    crear: [
        { id: 'txtTipoTerceros_Descripcion', valor: 'descTipoTercero' },
        { id: 'txtTiposTerceros_IntPrecio', tipo: 'lookup', opcion: '1 - Precio 1' },
        { id: 'chkTiposTerceros_NoBloqueaxCupo', tipo: 'check' },
        // Agrupación solo se habilita con Valor Unitario "Por Rango"
        { id: 'rgTiposTerceros_ModoValor', tipo: 'radio', opcion: 'Por Rango' },
        { id: 'chkTiposTerceros_Agrupa', tipo: 'check' },
        { id: 'txtTiposTerceros_CantidadMinima', valor: '5' },
        { id: 'txtTiposTerceros_ValorMinimo', valor: '1000' }
    ],
    editar: [
        { id: 'txtTipoTerceros_Descripcion', valor: 'NuevaDescripciónTipoTerceros' },
        { id: 'rgTiposTerceros_ModoValor', tipo: 'radio', opcion: 'Por Lista' }
    ],
    validarEditado: 'NuevaDescripciónTipoTerceros'
};

fixture `Prueba Tipo Terceros - Test Hgi360 Standard`
    .page(testAdmin8901Config.pagina)
    .beforeEach(async t => {
        await prepararNavegador360(t, testAdmin8901Config.pagina);
    })
    .afterEach(async t => {
        await limpiarCache360(t);
    });

test('Prueba Tipo Tercero Test Hgi360 Standard - Test Hgi360 Standard', async t => {
    await ejecutarCrudMaestro(t, testAdmin8901Config, MAESTRO);
});
