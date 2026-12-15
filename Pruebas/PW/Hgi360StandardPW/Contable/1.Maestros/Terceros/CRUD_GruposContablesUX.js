import { test } from '@playwright/test';
import { cerrarSesion360, ingresarAplicacion } from '../../../../../../Funciones/HelpersHgi360PW.js';
import { ejecutarCrudMaestroContable360 } from '../../../../../../Funciones/HelpersMaestrosContable360PW.js';
import { testContable8901Config } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Contable > Maestros > Terceros > Grupos Contables. Grabado en vivo el 13-dic-2026 (empresa 8902): crea el grupo 99, edita la descripción y lo elimina.
 */
const MAESTRO = {
    "opcion": "Grupos Contables",
    "grid": "#PnlGridGruposContables",
    "btnNuevo": "#PnlGridGruposContables [aria-label=\"Nuevo\"]",
    "formulario": "#PnlGestionGrupoContable",
    "btnGuardar": "#BtnGuardarGrupoContable",
    "codigo": "QA GRUPO PRUEBA",
    "crear": [
        {
            "id": "txtGrupoContable_Id",
            "valor": "99"
        },
        {
            "id": "txtGrupoContable_Descripcion",
            "valor": "QA GRUPO PRUEBA"
        }
    ],
    "editar": [
        {
            "id": "txtGrupoContable_Descripcion",
            "valor": "QA GRUPO PRUEBA EDITADO"
        }
    ],
    "textoCreado": "QA GRUPO PRUEBA",
    "textoEditado": "QA GRUPO PRUEBA EDITADO"
};

test.describe('Prueba GRUPOS CONTABLES - Test Hgi360 Standard', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testContable8901Config.pagina);
    });

    test('Prueba GRUPOS CONTABLES Test Hgi360 CRUD - Test Hgi360 Standard', async ({ page }) => {
        await ingresarAplicacion(page, testContable8901Config);
        await ejecutarCrudMaestroContable360(page, MAESTRO);
        await cerrarSesion360(page);
    });
});
