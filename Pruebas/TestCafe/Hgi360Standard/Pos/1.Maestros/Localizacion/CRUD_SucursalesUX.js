import { cerrarSesion360, ingresarAplicacion, limpiarCacheChromeTestCafe } from '../../../../../../Funciones/HelpersHgi360Web.js';
import { ejecutarCrudMaestroContable360 } from '../../../../../../Funciones/HelpersMaestrosContable360Web.js';
import { testPosWeb8901Config } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * POS > Maestros > Localización > Sucursales. Grabado en vivo el 14-dic-2026 (empresa 8902, AutPos): crea el código QA99 (activo), edita la descripción y lo elimina. En el POS este maestro ya es React (antes no estaba en el menú del POS).
 * Usa el CRUD genérico de los maestros React (HelpersMaestrosContable360Web.js), que sirve igual en POS.
 */
const MAESTRO = {
    "opcion": "Sucursales",
    "grid": "#PnlGridSucursales",
    "btnNuevo": "#BtnNuevoSucursal",
    "formulario": "#PnlGestionSucursales",
    "btnGuardar": "#BtnActualizarSucursal_btn",
    "codigo": "QA SUCURSAL PRUEBA",
    "crear": [
        {
            "id": "txtStrIdSucursal",
            "valor": "QA99"
        },
        {
            "id": "txtSucursales_Descripcion",
            "valor": "QA SUCURSAL PRUEBA"
        },
        {
            "id": "txtSucursales_IntEstado",
            "check": true
        }
    ],
    "editar": [
        {
            "id": "txtSucursales_Descripcion",
            "valor": "QA SUCURSAL PRUEBA EDITADA"
        }
    ],
    "textoCreado": "QA SUCURSAL PRUEBA",
    "textoEditado": "QA SUCURSAL PRUEBA EDITADA"
};

fixture `Prueba Sucursales Pos - Test Hgi360 Standard`
    .page(testPosWeb8901Config.pagina)
    .afterEach(async t => {
        await limpiarCacheChromeTestCafe(t);
    });

test('Prueba Sucursales Pos CRUD - Test Hgi360 Standard', async t => {
    await ingresarAplicacion(t, testPosWeb8901Config);
    await ejecutarCrudMaestroContable360(t, MAESTRO);
    await cerrarSesion360(t);
});
