import { test } from '@playwright/test';
import { cerrarSesion360, ingresarAplicacion } from '../../../../../../Funciones/HelpersHgi360PW.js';
import { ejecutarCrudMaestroContable360 } from '../../../../../../Funciones/HelpersMaestrosContable360PW.js';
import { testNominaConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Nómina > Maestros > Maestros > Puesto (código 97: el 98 ya existe en 8902). Grabado en vivo el 14-dic-2026 (empresa 8902, AutNomina): crea el registro de prueba, lo edita y lo elimina.
 */
const MAESTRO = {
    "opcion": "Puesto",
    "grid": "#PnlGridPuestos",
    "btnNuevo": "#BtnNuevoPuesto",
    "formulario": "#PnlGestionPuestos",
    "btnGuardar": "#BtnGuardarPuestos",
    "btnRefrescar": "#BtnRefreshPuestos",
    "codigo": "QA PUESTO",
    "crear": [
        {
            "id": "txtPuesto_Codigo",
            "valor": "97"
        },
        {
            "id": "txtPuesto_Descripcion",
            "valor": "QA PUESTO"
        }
    ],
    "editar": [
        {
            "id": "txtPuesto_Descripcion",
            "valor": "QA PUESTO EDITADA"
        }
    ],
    "textoCreado": "QA PUESTO",
    "textoEditado": "QA PUESTO EDITADA"
};

test.describe('Prueba Puesto Nomina - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testNominaConfig.pagina);
    });

    test('Prueba Puesto CRUD Nomina - Test Hgi360', async ({ page }) => {
        await ingresarAplicacion(page, testNominaConfig);
        await ejecutarCrudMaestroContable360(page, MAESTRO);
        await cerrarSesion360(page);
    });
});
