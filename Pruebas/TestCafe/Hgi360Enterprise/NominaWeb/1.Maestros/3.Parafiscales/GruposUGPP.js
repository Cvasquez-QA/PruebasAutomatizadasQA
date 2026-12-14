import { cerrarSesion360, ingresarAplicacion, limpiarCacheChromeTestCafe } from '../../../../../../Funciones/HelpersHgi360Web.js';
import { ejecutarCrudMaestroContable360 } from '../../../../../../Funciones/HelpersMaestrosContable360Web.js';
import { testNominaConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Nómina > Maestros > Parafiscales > Grupos UGPP. Grabado en vivo el 14-dic-2026 (empresa 8902, AutNomina): crea el registro de prueba, lo edita y lo elimina.
 */
const MAESTRO = {
    "opcion": "Grupos UGPP",
    "grid": "#PnlgridGruposUGPP",
    "btnNuevo": "#BtnNuevoGruposUGPP",
    "formulario": "#PnlGestionGruposUGPP",
    "btnGuardar": "#BtnGuardarGruposUGPP",
    "btnRefrescar": "#BtnRefreshGruposUGPP",
    "codigo": "QA GRUPO UGPP",
    "crear": [
        {
            "id": "txtGruposUGPP_Codigo",
            "valor": "99"
        },
        {
            "id": "txtGruposUGPP_Descripcion",
            "valor": "QA GRUPO UGPP"
        }
    ],
    "editar": [
        {
            "id": "txtGruposUGPP_Descripcion",
            "valor": "QA GRUPO UGPP EDITADA"
        }
    ],
    "textoCreado": "QA GRUPO UGPP",
    "textoEditado": "QA GRUPO UGPP EDITADA"
};

fixture `Prueba Grupos UGPP Nomina - Test Hgi360`
    .page(testNominaConfig.pagina)
    .afterEach(async t => {
        await limpiarCacheChromeTestCafe(t);
    });

test('Prueba Grupos UGPP CRUD Nomina - Test Hgi360', async t => {
    await ingresarAplicacion(t, testNominaConfig);
    await ejecutarCrudMaestroContable360(t, MAESTRO);
    await cerrarSesion360(t);
});
