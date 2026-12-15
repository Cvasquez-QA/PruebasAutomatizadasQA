import { test } from '@playwright/test';
import { cerrarSesion360, ingresarAplicacion } from '../../../../../../Funciones/HelpersHgi360PW.js';
import { ejecutarCrudMaestroContable360 } from '../../../../../../Funciones/HelpersMaestrosContable360PW.js';
import { testPosWeb8901Config } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * POS > Maestros > Impuestos y Unidades > Monedas. Grabado en vivo el 14-dic-2026 (empresa 8902, AutPos): crea la moneda QA (Código ISO ARS), edita la descripción y la elimina. Crear y eliminar verificados en vivo.
 * Usa el CRUD genérico de los maestros React (HelpersMaestrosContable360PW.js), que sirve igual en POS.
 */
const MAESTRO = {
    "opcion": "Monedas",
    "grid": "#PnlGridMonedas",
    "btnNuevo": "#BtnNuevoMoneda",
    "formulario": "#PnlGestionMonedas",
    "btnGuardar": "#BtnGuardarMoneda_btn",
    "codigo": "QA MONEDA PRUEBA",
    "crear": [
        {
            "id": "txtMoneda_Id",
            "valor": "QA"
        },
        {
            "id": "txtMoneda_Descripcion",
            "valor": "QA MONEDA PRUEBA"
        },
        {
            "id": "txtMoneda_CodigoFE_ISO",
            "lookup": "ARS"
        }
    ],
    "editar": [
        {
            "id": "txtMoneda_Descripcion",
            "valor": "QA MONEDA PRUEBA EDITADA"
        }
    ],
    "textoCreado": "QA MONEDA PRUEBA",
    "textoEditado": "QA MONEDA PRUEBA EDITADA"
};

test.describe('Prueba Monedas Pos - Test Hgi360 Standard', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPosWeb8901Config.pagina);
    });

    test('Prueba Monedas Pos CRUD - Test Hgi360 Standard', async ({ page }) => {
        await ingresarAplicacion(page, testPosWeb8901Config);
        await ejecutarCrudMaestroContable360(page, MAESTRO);
        await cerrarSesion360(page);
    });
});
