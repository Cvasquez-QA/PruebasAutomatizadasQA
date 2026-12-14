import { test } from '@playwright/test';
import { cerrarSesion360, ingresarAplicacion } from '../../../../../../Funciones/HelpersHgi360PW.js';
import { ejecutarCrudMaestroContable360 } from '../../../../../../Funciones/HelpersMaestrosContable360PW.js';
import { testContableConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Contable > Maestros > Activos Fijos > Grupos Activos. Grabado en vivo el 13-dic-2026 (empresa 8902): crea el grupo 99, edita la descripción y lo elimina.
 */
const MAESTRO = {
    "opcion": "Grupos Activos",
    "grid": "#PnlGridGruposActivos",
    "btnNuevo": "#PnlGridGruposActivos [aria-label=\"Nuevo\"]",
    "formulario": "#PnlGestionGruposActivos",
    "btnGuardar": "#BtnGuardarGrupoActivo",
    "codigo": "QA GRUPO ACTIVO PRUEBA",
    "crear": [
        {
            "id": "txtGrupoActivo_Id",
            "valor": "99"
        },
        {
            "id": "txtGrupoActivo_Descripcion",
            "valor": "QA GRUPO ACTIVO PRUEBA"
        }
    ],
    "editar": [
        {
            "id": "txtGrupoActivo_Descripcion",
            "valor": "QA GRUPO ACTIVO PRUEBA EDITADO"
        }
    ],
    "textoCreado": "QA GRUPO ACTIVO PRUEBA",
    "textoEditado": "QA GRUPO ACTIVO PRUEBA EDITADO"
};

test.describe('Prueba GRUPOS ACTIVOS - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testContableConfig.pagina);
    });

    test('Prueba GRUPOS ACTIVOS Test Hgi360 CRUD - Test Hgi360', async ({ page }) => {
        await ingresarAplicacion(page, testContableConfig);
        await ejecutarCrudMaestroContable360(page, MAESTRO);
        await cerrarSesion360(page);
    });
});
