import { cerrarSesion360, ingresarAplicacion, limpiarCacheChromeTestCafe } from '../../../../../../Funciones/HelpersHgi360Web.js';
import { ejecutarCrudMaestroContable360 } from '../../../../../../Funciones/HelpersMaestrosContable360Web.js';
import { testContableConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Contable > Maestros > Activos Fijos > Activos. Grabado en vivo el 13-dic-2026 (empresa 8902): crea el activo QA999 (solo código y descripción son obligatorios), edita descripción y serial y lo elimina.
 */
const MAESTRO = {
    "opcion": "Activos",
    "grid": "#PnlGridActivos",
    "btnNuevo": "#PnlGridActivos [aria-label=\"Nuevo\"]",
    "formulario": "#PnlGestionActivos",
    "btnGuardar": "#BtnGuardarActivo",
    "btnRefrescar": "#PnlGridActivos [aria-label=\"Actualizar\"]",
    "codigo": "QA999",
    "crear": [
        {
            "id": "txtActivo_Id",
            "valor": "QA999"
        },
        {
            "id": "txtActivo_Descripcion",
            "valor": "QA ACTIVO PRUEBA"
        }
    ],
    "editar": [
        {
            "id": "txtActivo_Descripcion",
            "valor": "QA ACTIVO PRUEBA EDITADO"
        },
        {
            "id": "txtActivo_Serial",
            "valor": "SERIALQA1"
        }
    ],
    "textoCreado": "QA ACTIVO PRUEBA",
    "textoEditado": "QA ACTIVO PRUEBA EDITADO"
};

fixture `Prueba ACTIVOS - Test Hgi360`
    .page(testContableConfig.pagina)
    .afterEach(async t => {
        await limpiarCacheChromeTestCafe(t);
    });

test('Prueba ACTIVOS Test Hgi360 CRUD - Test Hgi360', async t => {
    await ingresarAplicacion(t, testContableConfig);
    await ejecutarCrudMaestroContable360(t, MAESTRO);
    await cerrarSesion360(t);
});
