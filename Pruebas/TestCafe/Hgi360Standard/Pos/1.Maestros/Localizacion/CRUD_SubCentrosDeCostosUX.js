import { cerrarSesion360, ingresarAplicacion, limpiarCacheChromeTestCafe } from '../../../../../../Funciones/HelpersHgi360Web.js';
import { ejecutarCrudMaestroContable360 } from '../../../../../../Funciones/HelpersMaestrosContable360Web.js';
import { testPosWeb8901Config } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * POS > Maestros > Localización > SubCentro de Costo. Grabado en vivo el 14-dic-2026 (empresa 8902, AutPos): crea el código QA99 (activo), edita la descripción y lo elimina. En el POS este maestro ya es React (antes no estaba en el menú del POS).
 * Usa el CRUD genérico de los maestros React (HelpersMaestrosContable360Web.js), que sirve igual en POS.
 */
const MAESTRO = {
    "opcion": "SubCentro de Costo",
    "grid": "#PnlGridSubCentrosCostos",
    "btnNuevo": "#BtnNuevoSubCentroCosto",
    "formulario": "#PnlGestionSubCentrosCostos",
    "btnGuardar": "#BtnActualizarSubCentroCosto_btn",
    "codigo": "QA SUBCENTRO COSTO PRUEBA",
    "crear": [
        {
            "id": "txtSubCentroCosto_Codigo",
            "valor": "QA99"
        },
        {
            "id": "txtSubCentroCosto_Descripcion",
            "valor": "QA SUBCENTRO COSTO PRUEBA"
        },
        {
            "id": "txtSubCentroCosto_Estado",
            "check": true
        }
    ],
    "editar": [
        {
            "id": "txtSubCentroCosto_Descripcion",
            "valor": "QA SUBCENTRO COSTO PRUEBA EDITADA"
        }
    ],
    "textoCreado": "QA SUBCENTRO COSTO PRUEBA",
    "textoEditado": "QA SUBCENTRO COSTO PRUEBA EDITADA"
};

fixture `Prueba SubCentro de Costo Pos - Test Hgi360 Standard`
    .page(testPosWeb8901Config.pagina)
    .afterEach(async t => {
        await limpiarCacheChromeTestCafe(t);
    });

test('Prueba SubCentro de Costo Pos CRUD - Test Hgi360 Standard', async t => {
    await ingresarAplicacion(t, testPosWeb8901Config);
    await ejecutarCrudMaestroContable360(t, MAESTRO);
    await cerrarSesion360(t);
});
