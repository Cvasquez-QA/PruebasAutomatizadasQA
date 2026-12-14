import { cerrarSesion360, ingresarAplicacion, limpiarCacheChromeTestCafe } from '../../../../../../Funciones/HelpersHgi360Web.js';
import { ejecutarCrudMaestroContable360 } from '../../../../../../Funciones/HelpersMaestrosContable360Web.js';
import { testPosWebConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * POS > Maestros > Terceros > Categoria Puntos. Grabado en vivo el 14-dic-2026 (empresa 8902, AutPos): crea la categoría QA, edita la descripción y la elimina.
 * Usa el CRUD genérico de los maestros React (HelpersMaestrosContable360Web.js), que sirve igual en POS.
 */
const MAESTRO = {
    "opcion": "Categoria Puntos",
    "grid": "#PnlGridCategoriaPuntos",
    "btnNuevo": "#BtnNuevoCategoriaPuntos",
    "formulario": "#PnlGestionCategoriaPuntos",
    "btnGuardar": "#BtnGuardarCategoriaPuntos_btn",
    "codigo": "QA CATEGORIA PRUEBA",
    "crear": [
        {
            "id": "txtCategoriaPuntos_StrIdCategoriaPuntos",
            "valor": "QA"
        },
        {
            "id": "txtCategoriaPuntos_StrDescripcion",
            "valor": "QA CATEGORIA PRUEBA"
        }
    ],
    "editar": [
        {
            "id": "txtCategoriaPuntos_StrDescripcion",
            "valor": "QA CATEGORIA PRUEBA EDITADA"
        }
    ],
    "textoCreado": "QA CATEGORIA PRUEBA",
    "textoEditado": "QA CATEGORIA PRUEBA EDITADA"
};

fixture `Prueba Categoria Puntos Pos - Test Hgi360`
    .page(testPosWebConfig.pagina)
    .afterEach(async t => {
        await limpiarCacheChromeTestCafe(t);
    });

test('Prueba Categoria Puntos Pos CRUD - Test Hgi360', async t => {
    await ingresarAplicacion(t, testPosWebConfig);
    await ejecutarCrudMaestroContable360(t, MAESTRO);
    await cerrarSesion360(t);
});
