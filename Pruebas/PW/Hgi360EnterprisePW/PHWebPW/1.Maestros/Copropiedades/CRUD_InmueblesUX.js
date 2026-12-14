import { test } from '@playwright/test';
import { cerrarSesion360, ingresarAplicacion } from '../../../../../../Funciones/HelpersHgi360PW.js';
import { ejecutarCrudMaestroContable360 } from '../../../../../../Funciones/HelpersMaestrosContable360PW.js';
import { testPhConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * PH > Maestros > Copropiedades > Inmuebles. Grabado en vivo el 14-dic-2026 (empresa 8902, AutPH): crea el inmueble QA9 (propietario, arrendatario, administrador y delegado = tercero 1, son obligatorios), responde No a "información adicional", edita la descripción y lo elimina.
 * Usa el CRUD genérico de los maestros React (HelpersMaestrosContable360PW.js), que sirve igual en PH.
 */
const MAESTRO = {
    "opcion": "Inmuebles",
    "grid": "#PnlGridLocales",
    "btnNuevo": "#PnlGridLocales [aria-label=\"Nuevo\"]",
    "formulario": "#PnlGestionLocales",
    "btnGuardar": "#BtnGuardarLocales_btn",
    "btnRefrescar": "#PnlGridLocales [aria-label=\"Actualizar\"]",
    "codigo": "QA9",
    "crear": [
        {
            "id": "txtLocales_StrIdLocal",
            "valor": "QA9"
        },
        {
            "id": "txtLocales_StrDescripcion",
            "valor": "QA INMUEBLE PRUEBA"
        },
        {
            "id": "txtLocales_StrPropietario",
            "lookup": "1"
        },
        {
            "id": "txtLocales_StrArrendatario",
            "lookup": "1"
        },
        {
            "id": "txtLocales_StrAdministrador",
            "lookup": "1"
        },
        {
            "id": "txtLocales_StrDelegado",
            "lookup": "1"
        }
    ],
    "editar": [
        {
            "id": "txtLocales_StrDescripcion",
            "valor": "QA INMUEBLE EDITADO"
        }
    ],
    "textoCreado": "QA INMUEBLE PRUEBA",
    "textoEditado": "QA INMUEBLE EDITADO"
};

test.describe('Prueba Inmuebles PH - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPhConfig.pagina);
    });

    test('Prueba Inmuebles PH CRUD - Test Hgi360', async ({ page }) => {
        await ingresarAplicacion(page, testPhConfig);
        await ejecutarCrudMaestroContable360(page, MAESTRO);
        await cerrarSesion360(page);
    });
});
