import { cerrarSesion360, ingresarAplicacion, limpiarCacheChromeTestCafe } from '../../../../../../Funciones/HelpersHgi360Web.js';
import { ejecutarCrudMaestroContable360 } from '../../../../../../Funciones/HelpersMaestrosContable360Web.js';
import { testContableConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Contable > Maestros > Activos Fijos > Grupos Activos. Grabado en vivo el 13-dic-2026 (empresa 8902): crea el grupo 99, edita la descripción y lo elimina.
 */
const MAESTRO = {
    "opcion": "Grupos Activos",
    "grid": "#PnlGridGruposActivos",
    "btnNuevo": "#PnlGridGruposActivos [aria-label=\"Nuevo\"]",
    "formulario": "#PnlGestionGruposActivos",
    "btnGuardar": "#BtnGuardarGrupoActivo",
    "codigo": "QA GRUPO ACTIVO PRUEBA",
    "crear": [
        {
            "id": "txtGrupoActivo_Id",
            "valor": "99"
        },
        {
            "id": "txtGrupoActivo_Descripcion",
            "valor": "QA GRUPO ACTIVO PRUEBA"
        }
    ],
    "editar": [
        {
            "id": "txtGrupoActivo_Descripcion",
            "valor": "QA GRUPO ACTIVO PRUEBA EDITADO"
        }
    ],
    "textoCreado": "QA GRUPO ACTIVO PRUEBA",
    "textoEditado": "QA GRUPO ACTIVO PRUEBA EDITADO"
};

fixture `Prueba GRUPOS ACTIVOS - Test Hgi360`
    .page(testContableConfig.pagina)
    .afterEach(async t => {
        await limpiarCacheChromeTestCafe(t);
    });

test('Prueba GRUPOS ACTIVOS Test Hgi360 CRUD - Test Hgi360', async t => {
    await ingresarAplicacion(t, testContableConfig);
    await ejecutarCrudMaestroContable360(t, MAESTRO);
    await cerrarSesion360(t);
});
