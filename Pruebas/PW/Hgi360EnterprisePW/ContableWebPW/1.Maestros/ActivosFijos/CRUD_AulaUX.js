import { test } from '@playwright/test';
import { cerrarSesion360, ingresarAplicacion } from '../../../../../../Funciones/HelpersHgi360PW.js';
import { ejecutarCrudMaestroContable360 } from '../../../../../../Funciones/HelpersMaestrosContable360PW.js';
import { testContableConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Contable > Maestros > Activos Fijos > Aula (tabla ActParametro1). Grabado en vivo el 13-dic-2026 (empresa 8902): crea el aula 99, edita la descripción y la elimina.
 */
const MAESTRO = {
    "opcion": "Aula",
    "grid": "#PnlGridActParametro1",
    "btnNuevo": "#PnlGridActParametro1 [aria-label=\"Nuevo\"]",
    "formulario": "#PnlGestionActParametro1",
    "btnGuardar": "#BtnGuardarActParametro1",
    "codigo": "QA AULA PRUEBA",
    "crear": [
        {
            "id": "txtActParametro1_Id",
            "valor": "99"
        },
        {
            "id": "txtActParametro1_Descripcion",
            "valor": "QA AULA PRUEBA"
        }
    ],
    "editar": [
        {
            "id": "txtActParametro1_Descripcion",
            "valor": "QA AULA PRUEBA EDITADA"
        }
    ],
    "textoCreado": "QA AULA PRUEBA",
    "textoEditado": "QA AULA PRUEBA EDITADA"
};

test.describe('Prueba AULA - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testContableConfig.pagina);
    });

    test('Prueba AULA Test Hgi360 CRUD - Test Hgi360', async ({ page }) => {
        await ingresarAplicacion(page, testContableConfig);
        await ejecutarCrudMaestroContable360(page, MAESTRO);
        await cerrarSesion360(page);
    });
});
