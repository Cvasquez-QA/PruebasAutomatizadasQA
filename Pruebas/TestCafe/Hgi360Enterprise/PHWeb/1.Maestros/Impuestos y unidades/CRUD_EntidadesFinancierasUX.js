import { cerrarSesion360, ingresarAplicacion, limpiarCacheChromeTestCafe } from '../../../../../../Funciones/HelpersHgi360Web.js';
import { ejecutarCrudMaestroContable360 } from '../../../../../../Funciones/HelpersMaestrosContable360Web.js';
import { testPhConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * PH > Maestros > Impuestos y Unidades > Entidades Financieras. Grabado en vivo el 14-dic-2026 (empresa 8902, AutPH): crea la entidad QA9, edita la descripción y la elimina.
 * Usa el CRUD genérico de los maestros React (HelpersMaestrosContable360Web.js), que sirve igual en PH.
 */
const MAESTRO = {
    "opcion": "Entidades Financieras",
    "grid": "#PnlgridEntidadesFinancieras",
    "btnNuevo": "#BtnNuevoEntidadFinanciera",
    "formulario": "#PnlGestionEntidadesFinancieras",
    "btnGuardar": "#BtnActualizarEntidadFinanciera_btn",
    "btnRefrescar": "#BtnRefreshEntidadesFinancieras",
    "codigo": "QA9",
    "crear": [
        {
            "id": "txtIdEntidad",
            "valor": "QA9"
        },
        {
            "id": "txtEntidadFinanciera_Descripcion",
            "valor": "QA ENTIDAD PRUEBA"
        }
    ],
    "editar": [
        {
            "id": "txtEntidadFinanciera_Descripcion",
            "valor": "QA ENTIDAD EDITADA"
        }
    ],
    "textoCreado": "QA ENTIDAD PRUEBA",
    "textoEditado": "QA ENTIDAD EDITADA"
};

fixture `Prueba Entidades Financieras PH - Test Hgi360`
    .page(testPhConfig.pagina)
    .afterEach(async t => {
        await limpiarCacheChromeTestCafe(t);
    });

test('Prueba Entidades Financieras PH CRUD - Test Hgi360', async t => {
    await ingresarAplicacion(t, testPhConfig);
    await ejecutarCrudMaestroContable360(t, MAESTRO);
    await cerrarSesion360(t);
});
