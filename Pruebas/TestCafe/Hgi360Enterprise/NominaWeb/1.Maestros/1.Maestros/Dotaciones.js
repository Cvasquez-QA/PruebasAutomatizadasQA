import { cerrarSesion360, ingresarAplicacion, limpiarCacheChromeTestCafe } from '../../../../../../Funciones/HelpersHgi360Web.js';
import { ejecutarCrudMaestroContable360 } from '../../../../../../Funciones/HelpersMaestrosContable360Web.js';
import { testNominaConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Nómina > Maestros > Maestros > Dotaciones. Grabado en vivo el 14-dic-2026 (empresa 8902, AutNomina): crea el registro de prueba, lo edita y lo elimina.
 */
const MAESTRO = {
    "opcion": "Dotaciones",
    "grid": "#PnlgridDotaciones",
    "btnNuevo": "#BtnNuevoDotaciones",
    "formulario": "#PnlGestionDotaciones",
    "btnGuardar": "#BtnGuardarDotaciones",
    "btnRefrescar": "#BtnRefreshDotaciones",
    "codigo": "QA DOTACION",
    "crear": [
        {
            "id": "txtDotaciones_Codigo",
            "valor": "99"
        },
        {
            "id": "txtDotaciones_Descripcion",
            "valor": "QA DOTACION"
        }
    ],
    "editar": [
        {
            "id": "txtDotaciones_Descripcion",
            "valor": "QA DOTACION EDITADA"
        }
    ],
    "textoCreado": "QA DOTACION",
    "textoEditado": "QA DOTACION EDITADA"
};

fixture `Prueba Dotaciones Nomina - Test Hgi360`
    .page(testNominaConfig.pagina)
    .afterEach(async t => {
        await limpiarCacheChromeTestCafe(t);
    });

test('Prueba Dotaciones CRUD Nomina - Test Hgi360', async t => {
    await ingresarAplicacion(t, testNominaConfig);
    await ejecutarCrudMaestroContable360(t, MAESTRO);
    await cerrarSesion360(t);
});
