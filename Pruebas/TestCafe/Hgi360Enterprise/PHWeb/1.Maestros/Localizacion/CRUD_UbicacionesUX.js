import { cerrarSesion360, ingresarAplicacion, limpiarCacheChromeTestCafe } from '../../../../../../Funciones/HelpersHgi360Web.js';
import { ejecutarCrudMaestroContable360 } from '../../../../../../Funciones/HelpersMaestrosContable360Web.js';
import { testPhConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * PH > Maestros > Localización > Ubicaciones. Grabado en vivo el 14-dic-2026 (empresa 8902, AutPH): crea la ubicación QA9, edita la descripción y la elimina.
 * Usa el CRUD genérico de los maestros React (HelpersMaestrosContable360Web.js), que sirve igual en PH.
 */
const MAESTRO = {
    "opcion": "Ubicaciones",
    "grid": "#PnlGridUbicaciones",
    "btnNuevo": "#BtnNuevoUbicacion",
    "formulario": "#PnlGestionUbicaciones",
    "btnGuardar": "#BtnGuardarUbicacion_btn",
    "btnRefrescar": "#BtnRefreshUbicaciones",
    "codigo": "QA9",
    "crear": [
        {
            "id": "txtUbicacion_Codigo",
            "valor": "QA9"
        },
        {
            "id": "txtUbicacion_Descripcion",
            "valor": "QA UBICACION PRUEBA"
        }
    ],
    "editar": [
        {
            "id": "txtUbicacion_Descripcion",
            "valor": "QA UBICACION EDITADA"
        }
    ],
    "textoCreado": "QA UBICACION PRUEBA",
    "textoEditado": "QA UBICACION EDITADA"
};

fixture `Prueba Ubicaciones PH - Test Hgi360`
    .page(testPhConfig.pagina)
    .afterEach(async t => {
        await limpiarCacheChromeTestCafe(t);
    });

test('Prueba Ubicaciones PH CRUD - Test Hgi360', async t => {
    await ingresarAplicacion(t, testPhConfig);
    await ejecutarCrudMaestroContable360(t, MAESTRO);
    await cerrarSesion360(t);
});
