import { cerrarSesion360, ingresarAplicacion, limpiarCacheChromeTestCafe } from '../../../../../../Funciones/HelpersHgi360Web.js';
import { ejecutarCrudMaestroContable360 } from '../../../../../../Funciones/HelpersMaestrosContable360Web.js';
import { testContable8901Config } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Contable > Maestros > Terceros > Grupos Contables. Grabado en vivo el 13-dic-2026 (empresa 8902): crea el grupo 99, edita la descripción y lo elimina.
 */
const MAESTRO = {
    "opcion": "Grupos Contables",
    "grid": "#PnlGridGruposContables",
    "btnNuevo": "#PnlGridGruposContables [aria-label=\"Nuevo\"]",
    "formulario": "#PnlGestionGrupoContable",
    "btnGuardar": "#BtnGuardarGrupoContable",
    "codigo": "QA GRUPO PRUEBA",
    "crear": [
        {
            "id": "txtGrupoContable_Id",
            "valor": "99"
        },
        {
            "id": "txtGrupoContable_Descripcion",
            "valor": "QA GRUPO PRUEBA"
        }
    ],
    "editar": [
        {
            "id": "txtGrupoContable_Descripcion",
            "valor": "QA GRUPO PRUEBA EDITADO"
        }
    ],
    "textoCreado": "QA GRUPO PRUEBA",
    "textoEditado": "QA GRUPO PRUEBA EDITADO"
};

fixture `Prueba GRUPOS CONTABLES - Test Hgi360 Standard`
    .page(testContable8901Config.pagina)
    .afterEach(async t => {
        await limpiarCacheChromeTestCafe(t);
    });

test('Prueba GRUPOS CONTABLES Test Hgi360 CRUD - Test Hgi360 Standard', async t => {
    await ingresarAplicacion(t, testContable8901Config);
    await ejecutarCrudMaestroContable360(t, MAESTRO);
    await cerrarSesion360(t);
});
