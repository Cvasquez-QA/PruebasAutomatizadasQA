import { test } from '@playwright/test';
import { cerrarSesion360, ingresarAplicacion } from '../../../../../../Funciones/HelpersHgi360PW.js';
import { ejecutarCrudMaestroContable360 } from '../../../../../../Funciones/HelpersMaestrosContable360PW.js';
import { testNominaConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Nómina > Maestros > Maestros > Dotaciones. Grabado en vivo el 14-dic-2026 (empresa 8902, AutNomina): crea el registro de prueba, lo edita y lo elimina.
 */
const MAESTRO = {
    "opcion": "Dotaciones",
    "grid": "#PnlgridDotaciones",
    "btnNuevo": "#BtnNuevoDotaciones",
    "formulario": "#PnlGestionDotaciones",
    "btnGuardar": "#BtnGuardarDotaciones",
    "btnRefrescar": "#BtnRefreshDotaciones",
    "codigo": "QA DOTACION",
    "crear": [
        {
            "id": "txtDotaciones_Codigo",
            "valor": "99"
        },
        {
            "id": "txtDotaciones_Descripcion",
            "valor": "QA DOTACION"
        }
    ],
    "editar": [
        {
            "id": "txtDotaciones_Descripcion",
            "valor": "QA DOTACION EDITADA"
        }
    ],
    "textoCreado": "QA DOTACION",
    "textoEditado": "QA DOTACION EDITADA"
};

test.describe('Prueba Dotaciones Nomina - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testNominaConfig.pagina);
    });

    test('Prueba Dotaciones CRUD Nomina - Test Hgi360', async ({ page }) => {
        await ingresarAplicacion(page, testNominaConfig);
        await ejecutarCrudMaestroContable360(page, MAESTRO);
        await cerrarSesion360(page);
    });
});
