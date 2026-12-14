import { cerrarSesion360, ingresarAplicacion, limpiarCacheChromeTestCafe } from '../../../../../../Funciones/HelpersHgi360Web.js';
import { ejecutarCrudMaestroContable360 } from '../../../../../../Funciones/HelpersMaestrosContable360Web.js';
import { testNominaConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Nómina > Maestros > Maestros > Escolaridad. Grabado en vivo el 14-dic-2026 (empresa 8902, AutNomina): crea el registro de prueba, lo edita y lo elimina.
 */
const MAESTRO = {
    "opcion": "Escolaridad",
    "grid": "#PnlGridEscolaridad",
    "btnNuevo": "#BtnNuevoEscolaridad",
    "formulario": "#PnlGestionEscolaridad",
    "btnGuardar": "#BtnGuardarEscolaridad",
    "btnRefrescar": "#BtnRefreshEscolaridad",
    "codigo": "QA ESCOLARIDAD",
    "crear": [
        {
            "id": "txtEscolaridad_Codigo",
            "valor": "99"
        },
        {
            "id": "txtEscolaridad_Descripcion",
            "valor": "QA ESCOLARIDAD"
        }
    ],
    "editar": [
        {
            "id": "txtEscolaridad_Descripcion",
            "valor": "QA ESCOLARIDAD EDITADA"
        }
    ],
    "textoCreado": "QA ESCOLARIDAD",
    "textoEditado": "QA ESCOLARIDAD EDITADA"
};

fixture `Prueba Escolaridad Nomina - Test Hgi360`
    .page(testNominaConfig.pagina)
    .afterEach(async t => {
        await limpiarCacheChromeTestCafe(t);
    });

test('Prueba Escolaridad CRUD Nomina - Test Hgi360', async t => {
    await ingresarAplicacion(t, testNominaConfig);
    await ejecutarCrudMaestroContable360(t, MAESTRO);
    await cerrarSesion360(t);
});
