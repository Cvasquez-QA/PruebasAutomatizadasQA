import { cerrarSesion360, ingresarAplicacion, limpiarCacheChromeTestCafe } from '../../../../../../Funciones/HelpersHgi360Web.js';
import { ejecutarCrudMaestroContable360 } from '../../../../../../Funciones/HelpersMaestrosContable360Web.js';
import { testContableConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Contable > Maestros > Terceros > Terceros. Grabado en vivo el 13-dic-2026 (empresa 8902): crea el tercero jurídico NIT 900999991 (tipo NI, razón social; el nombre se llena solo), responde No a 'información adicional', edita la razón social y lo elimina.
 */
const MAESTRO = {
    "opcion": "Terceros",
    "grid": "#PnlGridTerceros",
    "btnNuevo": "#BtnNuevoTercero",
    "formulario": "#PnlGestionTerceros",
    "btnGuardar": "#BtnGuardarTercero",
    "btnRefrescar": "#BtnRefreshTerceros",
    "codigo": "900999991",
    "crear": [
        {
            "id": "txtTercero_Id",
            "valor": "900999991"
        },
        {
            "id": "txtTercero_PApellido",
            "valor": "QA TERCERO PRUEBA"
        },
        {
            "id": "txtTercero_Tipo_Id",
            "lookup": "NI"
        }
    ],
    "editar": [
        {
            "id": "txtTercero_PApellido",
            "valor": "QA TERCERO PRUEBA EDITADO"
        }
    ],
    "textoCreado": "QA TERCERO PRUEBA",
    "textoEditado": "QA TERCERO PRUEBA EDITADO"
};

fixture `Prueba TERCEROS - Test Hgi360`
    .page(testContableConfig.pagina)
    .afterEach(async t => {
        await limpiarCacheChromeTestCafe(t);
    });

test('Prueba TERCEROS Test Hgi360 CRUD - Test Hgi360', async t => {
    await ingresarAplicacion(t, testContableConfig);
    await ejecutarCrudMaestroContable360(t, MAESTRO);
    await cerrarSesion360(t);
});
