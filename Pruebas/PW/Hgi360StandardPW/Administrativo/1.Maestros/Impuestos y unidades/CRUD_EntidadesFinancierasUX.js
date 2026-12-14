import { test } from '@playwright/test';
import { cerrarSesion360, ingresarAplicacion } from '../../../../../../Funciones/HelpersHgi360PW.js';
import { ejecutarCrudMaestroContable360 } from '../../../../../../Funciones/HelpersMaestrosContable360PW.js';
import { testAdmin8901Config } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Standard (8901): creada el 14-dic-2026 a partir de la versión de POS/PH; pantalla e ids revisados en vivo en 8901 (AutAdmin).
 * PH > Maestros > Impuestos y Unidades > Entidades Financieras. Grabado en vivo el 14-dic-2026 (empresa 8902, AutPH): crea la entidad QA9, edita la descripción y la elimina.
 * Usa el CRUD genérico de los maestros React (HelpersMaestrosContable360PW.js), que sirve igual en PH.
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

test.describe('Prueba Entidades Financieras Admin - Test Hgi360 Standard', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdmin8901Config.pagina);
    });

    test('Prueba Entidades Financieras Admin CRUD - Test Hgi360 Standard', async ({ page }) => {
        await ingresarAplicacion(page, testAdmin8901Config);
        await ejecutarCrudMaestroContable360(page, MAESTRO);
        await cerrarSesion360(page);
    });
});
