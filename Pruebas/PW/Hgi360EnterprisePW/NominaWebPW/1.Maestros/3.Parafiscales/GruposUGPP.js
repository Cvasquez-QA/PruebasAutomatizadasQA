import { test } from '@playwright/test';
import { cerrarSesion360, ingresarAplicacion } from '../../../../../../Funciones/HelpersHgi360PW.js';
import { ejecutarCrudMaestroContable360 } from '../../../../../../Funciones/HelpersMaestrosContable360PW.js';
import { testNominaConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Nómina > Maestros > Parafiscales > Grupos UGPP. Grabado en vivo el 14-dic-2026 (empresa 8902, AutNomina): crea el registro de prueba, lo edita y lo elimina.
 */
const MAESTRO = {
    "opcion": "Grupos UGPP",
    "grid": "#PnlgridGruposUGPP",
    "btnNuevo": "#BtnNuevoGruposUGPP",
    "formulario": "#PnlGestionGruposUGPP",
    "btnGuardar": "#BtnGuardarGruposUGPP",
    "btnRefrescar": "#BtnRefreshGruposUGPP",
    "codigo": "QA GRUPO UGPP",
    "crear": [
        {
            "id": "txtGruposUGPP_Codigo",
            "valor": "99"
        },
        {
            "id": "txtGruposUGPP_Descripcion",
            "valor": "QA GRUPO UGPP"
        }
    ],
    "editar": [
        {
            "id": "txtGruposUGPP_Descripcion",
            "valor": "QA GRUPO UGPP EDITADA"
        }
    ],
    "textoCreado": "QA GRUPO UGPP",
    "textoEditado": "QA GRUPO UGPP EDITADA"
};

test.describe('Prueba Grupos UGPP Nomina - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testNominaConfig.pagina);
    });

    test('Prueba Grupos UGPP CRUD Nomina - Test Hgi360', async ({ page }) => {
        await ingresarAplicacion(page, testNominaConfig);
        await ejecutarCrudMaestroContable360(page, MAESTRO);
        await cerrarSesion360(page);
    });
});
