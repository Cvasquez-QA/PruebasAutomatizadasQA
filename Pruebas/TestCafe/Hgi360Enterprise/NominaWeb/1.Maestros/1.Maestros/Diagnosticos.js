import { cerrarSesion360, ingresarAplicacion, limpiarCacheChromeTestCafe } from '../../../../../../Funciones/HelpersHgi360Web.js';
import { ejecutarCrudMaestroContable360 } from '../../../../../../Funciones/HelpersMaestrosContable360Web.js';
import { testNominaConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Nómina > Maestros > Maestros > Diagnósticos (Tipo queda en Comunes). Grabado en vivo el 14-dic-2026 (empresa 8902, AutNomina): crea el registro de prueba, lo edita y lo elimina.
 */
const MAESTRO = {
    "opcion": "Diagnósticos",
    "grid": "#PnlGridDiagnosticos",
    "btnNuevo": "#BtnNuevoDiagnosticos",
    "formulario": "#PnlGestionDiagnosticos",
    "btnGuardar": "#BtnGuardarDiagnosticos",
    "btnRefrescar": "#BtnRefreshDiagnosticos",
    "codigo": "QA DIAGNOSTICO",
    "crear": [
        {
            "id": "txtDiagnosticos_StrIdDiagnostico",
            "valor": "QA99"
        },
        {
            "id": "txtDiagnosticos_StrDescripcion",
            "valor": "QA DIAGNOSTICO"
        }
    ],
    "editar": [
        {
            "id": "txtDiagnosticos_StrDescripcion",
            "valor": "QA DIAGNOSTICO EDITADA"
        }
    ],
    "textoCreado": "QA DIAGNOSTICO",
    "textoEditado": "QA DIAGNOSTICO EDITADA"
};

fixture `Prueba Diagnosticos Nomina - Test Hgi360`
    .page(testNominaConfig.pagina)
    .afterEach(async t => {
        await limpiarCacheChromeTestCafe(t);
    });

test('Prueba Diagnosticos CRUD Nomina - Test Hgi360', async t => {
    await ingresarAplicacion(t, testNominaConfig);
    await ejecutarCrudMaestroContable360(t, MAESTRO);
    await cerrarSesion360(t);
});
