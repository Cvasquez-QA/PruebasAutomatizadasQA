import { test } from '@playwright/test';
import { cerrarSesion360, ingresarAplicacion } from '../../../../../../Funciones/HelpersHgi360PW.js';
import { ejecutarCrudMaestroContable360 } from '../../../../../../Funciones/HelpersMaestrosContable360PW.js';
import { testGourmetConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * POS Gourmet > Maestros > Impuestos y Unidades > Descuentos. Grabado en vivo el 14-dic-2026 (empresa 8902, AutGourmet): crea el descuento QA (5 %), edita la descripción y lo elimina.
 * Usa el CRUD genérico de los maestros React (HelpersMaestrosContable360PW.js), que sirve igual en POS Gourmet.
 */
const MAESTRO = {
    "opcion": "Descuentos",
    "grid": "#PnlGridDescuentos",
    "btnNuevo": "#BtnNuevoDescuentos",
    "formulario": "#PnlGestionDescuentos",
    "btnGuardar": "#BtnGuardarDescuentos_btn",
    "codigo": "QA DESCUENTO PRUEBA",
    "crear": [
        {
            "id": "txtDescuentos_StrIdDescuento",
            "valor": "QA"
        },
        {
            "id": "txtDescuentos_StrDescripcion",
            "valor": "QA DESCUENTO PRUEBA"
        },
        {
            "id": "txtDescuentos_IntPorDescuento",
            "valor": "5"
        }
    ],
    "editar": [
        {
            "id": "txtDescuentos_StrDescripcion",
            "valor": "QA DESCUENTO PRUEBA EDITADO"
        }
    ],
    "textoCreado": "QA DESCUENTO PRUEBA",
    "textoEditado": "QA DESCUENTO PRUEBA EDITADO"
};

test.describe('Prueba Descuentos Gourmet - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testGourmetConfig.pagina);
    });

    test('Prueba Descuentos Gourmet CRUD - Test Hgi360', async ({ page }) => {
        await ingresarAplicacion(page, testGourmetConfig);
        await ejecutarCrudMaestroContable360(page, MAESTRO);
        await cerrarSesion360(page);
    });
});
