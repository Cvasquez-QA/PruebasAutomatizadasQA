import { cerrarSesion360, ingresarAplicacion, limpiarCacheChromeTestCafe } from '../../../../../../Funciones/HelpersHgi360Web.js';
import { ejecutarCrudMaestroContable360 } from '../../../../../../Funciones/HelpersMaestrosContable360Web.js';
import { testNominaConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Nómina > Maestros > Maestros > Evaluación. Grabado en vivo el 14-dic-2026 (empresa 8902, AutNomina): crea el registro de prueba, lo edita y lo elimina.
 */
const MAESTRO = {
    "opcion": "Evaluación",
    "grid": "#PnlGridEvaluaciones",
    "btnNuevo": "#BtnNuevoEvaluacion",
    "formulario": "#PnlGestionEvaluaciones",
    "btnGuardar": "#BtnGuardarEvaluaciones",
    "btnRefrescar": "#BtnRefreshEvaluaciones",
    "codigo": "QA EVALUACION",
    "crear": [
        {
            "id": "txtEvaluacion_Id",
            "valor": "99"
        },
        {
            "id": "txtEvaluacion_Descripcion",
            "valor": "QA EVALUACION"
        }
    ],
    "editar": [
        {
            "id": "txtEvaluacion_Descripcion",
            "valor": "QA EVALUACION EDITADA"
        }
    ],
    "textoCreado": "QA EVALUACION",
    "textoEditado": "QA EVALUACION EDITADA"
};

fixture `Prueba Evaluacion Nomina - Test Hgi360`
    .page(testNominaConfig.pagina)
    .afterEach(async t => {
        await limpiarCacheChromeTestCafe(t);
    });

test('Prueba Evaluacion CRUD Nomina - Test Hgi360', async t => {
    await ingresarAplicacion(t, testNominaConfig);
    await ejecutarCrudMaestroContable360(t, MAESTRO);
    await cerrarSesion360(t);
});
