import { test } from '@playwright/test';
import { cerrarSesion360, ingresarAplicacion } from '../../../../../../Funciones/HelpersHgi360PW.js';
import { ejecutarCrudMaestroContable360 } from '../../../../../../Funciones/HelpersMaestrosContable360PW.js';
import { testContableConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Contable > Maestros > Activos Fijos > Ubicaciones. Grabado en vivo el 13-dic-2026 (empresa 8902): crea la ubicación 98 (la 99 ya existe como ejemplo), edita la descripción, la desmarca como Activa y la elimina.
 */
const MAESTRO = {
    "opcion": "Ubicaciones",
    "grid": "#PnlGridUbicaciones",
    "btnNuevo": "#PnlGridUbicaciones [aria-label=\"Nuevo\"]",
    "formulario": "#PnlGestionUbicaciones",
    "btnGuardar": "#BtnGuardarUbicacion",
    "codigo": "QA UBICACION PRUEBA",
    "crear": [
        {
            "id": "txtUbicacion_Codigo",
            "valor": "98"
        },
        {
            "id": "txtUbicacion_Descripcion",
            "valor": "QA UBICACION PRUEBA"
        }
    ],
    "editar": [
        {
            "id": "txtUbicacion_Descripcion",
            "valor": "QA UBICACION PRUEBA EDITADA"
        },
        {
            "id": "txtUbicacion_Estado",
            "check": true
        }
    ],
    "textoCreado": "QA UBICACION PRUEBA",
    "textoEditado": "QA UBICACION PRUEBA EDITADA"
};

test.describe('Prueba UBICACIONES - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testContableConfig.pagina);
    });

    test('Prueba UBICACIONES Test Hgi360 CRUD - Test Hgi360', async ({ page }) => {
        await ingresarAplicacion(page, testContableConfig);
        await ejecutarCrudMaestroContable360(page, MAESTRO);
        await cerrarSesion360(page);
    });
});
