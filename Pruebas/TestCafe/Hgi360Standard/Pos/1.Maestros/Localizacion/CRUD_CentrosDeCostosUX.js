import { cerrarSesion360, ingresarAplicacion, limpiarCacheChromeTestCafe } from '../../../../../../Funciones/HelpersHgi360Web.js';
import { ejecutarCrudMaestroContable360 } from '../../../../../../Funciones/HelpersMaestrosContable360Web.js';
import { testPosWeb8901Config } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * POS > Maestros > Localización > Centro de Costo. Grabado en vivo el 14-dic-2026 (empresa 8902, AutPos): crea el código QA99 (activo), edita la descripción y lo elimina. En el POS este maestro ya es React (antes no estaba en el menú del POS).
 * Usa el CRUD genérico de los maestros React (HelpersMaestrosContable360Web.js), que sirve igual en POS.
 */
const MAESTRO = {
    "opcion": "Centro de Costo",
    "grid": "#PnlGridCentrosCostos",
    "btnNuevo": "#BtnNuevoCentroCosto",
    "formulario": "#PnlGestionCentrosCostos",
    "btnGuardar": "#BtnActualizarCentroCosto_btn",
    "codigo": "QA CENTRO COSTO PRUEBA",
    "crear": [
        {
            "id": "txtCentroCosto_Codigo",
            "valor": "QA99"
        },
        {
            "id": "txtCentroCosto_Descripcion",
            "valor": "QA CENTRO COSTO PRUEBA"
        },
        {
            "id": "txtCentroCosto_Estado",
            "check": true
        }
    ],
    "editar": [
        {
            "id": "txtCentroCosto_Descripcion",
            "valor": "QA CENTRO COSTO PRUEBA EDITADA"
        }
    ],
    "textoCreado": "QA CENTRO COSTO PRUEBA",
    "textoEditado": "QA CENTRO COSTO PRUEBA EDITADA"
};

fixture `Prueba Centro de Costo Pos - Test Hgi360 Standard`
    .page(testPosWeb8901Config.pagina)
    .afterEach(async t => {
        await limpiarCacheChromeTestCafe(t);
    });

test('Prueba Centro de Costo Pos CRUD - Test Hgi360 Standard', async t => {
    await ingresarAplicacion(t, testPosWeb8901Config);
    await ejecutarCrudMaestroContable360(t, MAESTRO);
    await cerrarSesion360(t);
});
