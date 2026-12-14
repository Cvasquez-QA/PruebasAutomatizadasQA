import { test } from '@playwright/test';
import { cerrarSesion360, ingresarAplicacion } from '../../../../../../Funciones/HelpersHgi360PW.js';
import { ejecutarCrudMaestroContable360 } from '../../../../../../Funciones/HelpersMaestrosContable360PW.js';
import { testNominaConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Nómina > Maestros > Maestros > Evaluación. Grabado en vivo el 14-dic-2026 (empresa 8902, AutNomina): crea el registro de prueba, lo edita y lo elimina.
 */
const MAESTRO = {
    "opcion": "Evaluación",
    "grid": "#PnlGridEvaluaciones",
    "btnNuevo": "#BtnNuevoEvaluacion",
    "formulario": "#PnlGestionEvaluaciones",
    "btnGuardar": "#BtnGuardarEvaluaciones",
    "btnRefrescar": "#BtnRefreshEvaluaciones",
    "codigo": "QA EVALUACION",
    "crear": [
        {
            "id": "txtEvaluacion_Id",
            "valor": "99"
        },
        {
            "id": "txtEvaluacion_Descripcion",
            "valor": "QA EVALUACION"
        }
    ],
    "editar": [
        {
            "id": "txtEvaluacion_Descripcion",
            "valor": "QA EVALUACION EDITADA"
        }
    ],
    "textoCreado": "QA EVALUACION",
    "textoEditado": "QA EVALUACION EDITADA"
};

test.describe('Prueba Evaluacion Nomina - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testNominaConfig.pagina);
    });

    test('Prueba Evaluacion CRUD Nomina - Test Hgi360', async ({ page }) => {
        await ingresarAplicacion(page, testNominaConfig);
        await ejecutarCrudMaestroContable360(page, MAESTRO);
        await cerrarSesion360(page);
    });
});
