import { cerrarSesion360, ingresarAplicacion, limpiarCacheChromeTestCafe } from '../../../../../../Funciones/HelpersHgi360Web.js';
import { ejecutarCrudMaestroContable360 } from '../../../../../../Funciones/HelpersMaestrosContable360Web.js';
import { testContable8901Config } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Contable > Maestros > Configuración > Comprobantes. Grabado en vivo el 13-dic-2026 (empresa 8902): crea QA99 con Maneja Consecutivo, edita la descripción y lo elimina.
 */
const MAESTRO = {
    "opcion": "Comprobantes",
    "grid": "#PnlMaestroGridComprobantes",
    "btnNuevo": "#BtnNuevoComprobante",
    "formulario": "#PnlMaestroGestionComprobantes",
    "btnGuardar": "#BtnGuardarComprobante",
    "codigo": "QA99",
    "crear": [
        {
            "id": "txtMaestroComprobante_Codigo",
            "valor": "QA99"
        },
        {
            "id": "txtMaestroComprobante_Descripcion",
            "valor": "PRUEBA QA COMPROBANTE"
        },
        {
            "id": "txtMaestroComprobante_ControlConsecutivo",
            "check": true
        }
    ],
    "editar": [
        {
            "id": "txtMaestroComprobante_Descripcion",
            "valor": "PRUEBA QA COMPROBANTE EDITADO"
        }
    ],
    "textoCreado": "PRUEBA QA COMPROBANTE",
    "textoEditado": "PRUEBA QA COMPROBANTE EDITADO"
};

fixture `Prueba COMPROBANTES - Test Hgi360 Standard`
    .page(testContable8901Config.pagina)
    .afterEach(async t => {
        await limpiarCacheChromeTestCafe(t);
    });

test('Prueba COMPROBANTES Test Hgi360 CRUD - Test Hgi360 Standard', async t => {
    await ingresarAplicacion(t, testContable8901Config);
    await ejecutarCrudMaestroContable360(t, MAESTRO);
    await cerrarSesion360(t);
});
