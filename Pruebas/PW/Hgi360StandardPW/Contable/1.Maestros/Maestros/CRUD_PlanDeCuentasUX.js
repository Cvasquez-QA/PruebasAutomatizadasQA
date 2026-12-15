import { test } from '@playwright/test';
import { cerrarSesion360, ingresarAplicacion } from '../../../../../../Funciones/HelpersHgi360PW.js';
import { ejecutarCrudMaestroContable360 } from '../../../../../../Funciones/HelpersMaestrosContable360PW.js';
import { testContable8901Config } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Contable > Maestros > Maestros > Plan de Cuentas. Grabado en vivo el 13-dic-2026 (empresa 8902): crea la cuenta auxiliar 11050599 que maneja Tercero, la edita (descripción y Maneja Sucursal) y la elimina.
 */
const MAESTRO = {
    "opcion": "Plan de Cuentas",
    "grid": "#PnlGridPlanContable",
    "btnNuevo": "#BtnNuevoPlanContable",
    "formulario": "#PnlGestionPlanContable",
    "btnGuardar": "#BtnGuardarPlanContable",
    "codigo": "11050599",
    "crear": [
        {
            "id": "TxtPlanContable_Codigo",
            "valor": "11050599"
        },
        {
            "id": "TxtPlanContable_Descripcion",
            "valor": "QA CUENTA PRUEBA"
        },
        {
            "id": "TxtPlancontable_Tercero",
            "check": true
        }
    ],
    "editar": [
        {
            "id": "TxtPlanContable_Descripcion",
            "valor": "QA CUENTA PRUEBA EDITADA"
        },
        {
            "id": "TxtPlancontable_Sucursal",
            "check": true
        }
    ],
    "textoCreado": "QA CUENTA PRUEBA",
    "textoEditado": "QA CUENTA PRUEBA EDITADA"
};

test.describe('Prueba PLAN DE CUENTAS - Test Hgi360 Standard', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testContable8901Config.pagina);
    });

    test('Prueba PLAN DE CUENTAS Test Hgi360 CRUD - Test Hgi360 Standard', async ({ page }) => {
        await ingresarAplicacion(page, testContable8901Config);
        await ejecutarCrudMaestroContable360(page, MAESTRO);
        await cerrarSesion360(page);
    });
});
