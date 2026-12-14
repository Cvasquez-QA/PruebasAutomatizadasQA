import { cerrarSesion360, ingresarAplicacion, limpiarCacheChromeTestCafe } from '../../../../../../Funciones/HelpersHgi360Web.js';
import { ejecutarCrudMaestroContable360 } from '../../../../../../Funciones/HelpersMaestrosContable360Web.js';
import { testGourmetConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * POS Gourmet > Maestros > Impuestos y Unidades > Descuentos. Grabado en vivo el 14-dic-2026 (empresa 8902, AutGourmet): crea el descuento QA (5 %), edita la descripción y lo elimina.
 * Usa el CRUD genérico de los maestros React (HelpersMaestrosContable360Web.js), que sirve igual en POS Gourmet.
 */
const MAESTRO = {
    "opcion": "Descuentos",
    "grid": "#PnlGridDescuentos",
    "btnNuevo": "#BtnNuevoDescuentos",
    "formulario": "#PnlGestionDescuentos",
    "btnGuardar": "#BtnGuardarDescuentos_btn",
    "codigo": "QA DESCUENTO PRUEBA",
    "crear": [
        {
            "id": "txtDescuentos_StrIdDescuento",
            "valor": "QA"
        },
        {
            "id": "txtDescuentos_StrDescripcion",
            "valor": "QA DESCUENTO PRUEBA"
        },
        {
            "id": "txtDescuentos_IntPorDescuento",
            "valor": "5"
        }
    ],
    "editar": [
        {
            "id": "txtDescuentos_StrDescripcion",
            "valor": "QA DESCUENTO PRUEBA EDITADO"
        }
    ],
    "textoCreado": "QA DESCUENTO PRUEBA",
    "textoEditado": "QA DESCUENTO PRUEBA EDITADO"
};

fixture `Prueba Descuentos Gourmet - Test Hgi360`
    .page(testGourmetConfig.pagina)
    .afterEach(async t => {
        await limpiarCacheChromeTestCafe(t);
    });

test('Prueba Descuentos Gourmet CRUD - Test Hgi360', async t => {
    await ingresarAplicacion(t, testGourmetConfig);
    await ejecutarCrudMaestroContable360(t, MAESTRO);
    await cerrarSesion360(t);
});
