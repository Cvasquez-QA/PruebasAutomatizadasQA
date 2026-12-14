import { test } from '@playwright/test';
import { cerrarSesion360, ingresarAplicacion } from '../../../../../../Funciones/HelpersHgi360PW.js';
import { ejecutarCrudMaestroContable360 } from '../../../../../../Funciones/HelpersMaestrosContable360PW.js';
import { testNominaConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Nómina > Maestros > Maestros > Escolaridad. Grabado en vivo el 14-dic-2026 (empresa 8902, AutNomina): crea el registro de prueba, lo edita y lo elimina.
 */
const MAESTRO = {
    "opcion": "Escolaridad",
    "grid": "#PnlGridEscolaridad",
    "btnNuevo": "#BtnNuevoEscolaridad",
    "formulario": "#PnlGestionEscolaridad",
    "btnGuardar": "#BtnGuardarEscolaridad",
    "btnRefrescar": "#BtnRefreshEscolaridad",
    "codigo": "QA ESCOLARIDAD",
    "crear": [
        {
            "id": "txtEscolaridad_Codigo",
            "valor": "99"
        },
        {
            "id": "txtEscolaridad_Descripcion",
            "valor": "QA ESCOLARIDAD"
        }
    ],
    "editar": [
        {
            "id": "txtEscolaridad_Descripcion",
            "valor": "QA ESCOLARIDAD EDITADA"
        }
    ],
    "textoCreado": "QA ESCOLARIDAD",
    "textoEditado": "QA ESCOLARIDAD EDITADA"
};

test.describe('Prueba Escolaridad Nomina - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testNominaConfig.pagina);
    });

    test('Prueba Escolaridad CRUD Nomina - Test Hgi360', async ({ page }) => {
        await ingresarAplicacion(page, testNominaConfig);
        await ejecutarCrudMaestroContable360(page, MAESTRO);
        await cerrarSesion360(page);
    });
});
