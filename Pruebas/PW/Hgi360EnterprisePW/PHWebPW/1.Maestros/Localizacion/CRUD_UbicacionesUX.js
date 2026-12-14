import { test } from '@playwright/test';
import { cerrarSesion360, ingresarAplicacion } from '../../../../../../Funciones/HelpersHgi360PW.js';
import { ejecutarCrudMaestroContable360 } from '../../../../../../Funciones/HelpersMaestrosContable360PW.js';
import { testPhConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * PH > Maestros > Localización > Ubicaciones. Grabado en vivo el 14-dic-2026 (empresa 8902, AutPH): crea la ubicación QA9, edita la descripción y la elimina.
 * Usa el CRUD genérico de los maestros React (HelpersMaestrosContable360PW.js), que sirve igual en PH.
 */
const MAESTRO = {
    "opcion": "Ubicaciones",
    "grid": "#PnlGridUbicaciones",
    "btnNuevo": "#BtnNuevoUbicacion",
    "formulario": "#PnlGestionUbicaciones",
    "btnGuardar": "#BtnGuardarUbicacion_btn",
    "btnRefrescar": "#BtnRefreshUbicaciones",
    "codigo": "QA9",
    "crear": [
        {
            "id": "txtUbicacion_Codigo",
            "valor": "QA9"
        },
        {
            "id": "txtUbicacion_Descripcion",
            "valor": "QA UBICACION PRUEBA"
        }
    ],
    "editar": [
        {
            "id": "txtUbicacion_Descripcion",
            "valor": "QA UBICACION EDITADA"
        }
    ],
    "textoCreado": "QA UBICACION PRUEBA",
    "textoEditado": "QA UBICACION EDITADA"
};

test.describe('Prueba Ubicaciones PH - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPhConfig.pagina);
    });

    test('Prueba Ubicaciones PH CRUD - Test Hgi360', async ({ page }) => {
        await ingresarAplicacion(page, testPhConfig);
        await ejecutarCrudMaestroContable360(page, MAESTRO);
        await cerrarSesion360(page);
    });
});
