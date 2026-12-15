import { cerrarSesion360, ingresarAplicacion, limpiarCacheChromeTestCafe } from '../../../../../../Funciones/HelpersHgi360Web.js';
import { ejecutarCrudMaestroContable360 } from '../../../../../../Funciones/HelpersMaestrosContable360Web.js';
import { testContable8901Config } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Contable > Maestros > Maestros > Plan de Cuentas. Grabado en vivo el 13-dic-2026 (empresa 8902): crea la cuenta auxiliar 11050599 que maneja Tercero, la edita (descripción y Maneja Sucursal) y la elimina.
 */
const MAESTRO = {
    "opcion": "Plan de Cuentas",
    "grid": "#PnlGridPlanContable",
    "btnNuevo": "#BtnNuevoPlanContable",
    "formulario": "#PnlGestionPlanContable",
    "btnGuardar": "#BtnGuardarPlanContable",
    "codigo": "11050599",
    "crear": [
        {
            "id": "TxtPlanContable_Codigo",
            "valor": "11050599"
        },
        {
            "id": "TxtPlanContable_Descripcion",
            "valor": "QA CUENTA PRUEBA"
        },
        {
            "id": "TxtPlancontable_Tercero",
            "check": true
        }
    ],
    "editar": [
        {
            "id": "TxtPlanContable_Descripcion",
            "valor": "QA CUENTA PRUEBA EDITADA"
        },
        {
            "id": "TxtPlancontable_Sucursal",
            "check": true
        }
    ],
    "textoCreado": "QA CUENTA PRUEBA",
    "textoEditado": "QA CUENTA PRUEBA EDITADA"
};

fixture `Prueba PLAN DE CUENTAS - Test Hgi360 Standard`
    .page(testContable8901Config.pagina)
    .afterEach(async t => {
        await limpiarCacheChromeTestCafe(t);
    });

test('Prueba PLAN DE CUENTAS Test Hgi360 CRUD - Test Hgi360 Standard', async t => {
    await ingresarAplicacion(t, testContable8901Config);
    await ejecutarCrudMaestroContable360(t, MAESTRO);
    await cerrarSesion360(t);
});
