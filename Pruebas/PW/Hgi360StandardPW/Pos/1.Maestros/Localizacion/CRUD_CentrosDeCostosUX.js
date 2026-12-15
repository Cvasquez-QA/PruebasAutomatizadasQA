import { test } from '@playwright/test';
import { cerrarSesion360, ingresarAplicacion } from '../../../../../../Funciones/HelpersHgi360PW.js';
import { ejecutarCrudMaestroContable360 } from '../../../../../../Funciones/HelpersMaestrosContable360PW.js';
import { testPosWeb8901Config } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * POS > Maestros > Localización > Centro de Costo. Grabado en vivo el 14-dic-2026 (empresa 8902, AutPos): crea el código QA99 (activo), edita la descripción y lo elimina. En el POS este maestro ya es React (antes no estaba en el menú del POS).
 * Usa el CRUD genérico de los maestros React (HelpersMaestrosContable360PW.js), que sirve igual en POS.
 */
const MAESTRO = {
    "opcion": "Centro de Costo",
    "grid": "#PnlGridCentrosCostos",
    "btnNuevo": "#BtnNuevoCentroCosto",
    "formulario": "#PnlGestionCentrosCostos",
    "btnGuardar": "#BtnActualizarCentroCosto_btn",
    "codigo": "QA CENTRO COSTO PRUEBA",
    "crear": [
        {
            "id": "txtCentroCosto_Codigo",
            "valor": "QA99"
        },
        {
            "id": "txtCentroCosto_Descripcion",
            "valor": "QA CENTRO COSTO PRUEBA"
        },
        {
            "id": "txtCentroCosto_Estado",
            "check": true
        }
    ],
    "editar": [
        {
            "id": "txtCentroCosto_Descripcion",
            "valor": "QA CENTRO COSTO PRUEBA EDITADA"
        }
    ],
    "textoCreado": "QA CENTRO COSTO PRUEBA",
    "textoEditado": "QA CENTRO COSTO PRUEBA EDITADA"
};

test.describe('Prueba Centro de Costo Pos - Test Hgi360 Standard', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPosWeb8901Config.pagina);
    });

    test('Prueba Centro de Costo Pos CRUD - Test Hgi360 Standard', async ({ page }) => {
        await ingresarAplicacion(page, testPosWeb8901Config);
        await ejecutarCrudMaestroContable360(page, MAESTRO);
        await cerrarSesion360(page);
    });
});
