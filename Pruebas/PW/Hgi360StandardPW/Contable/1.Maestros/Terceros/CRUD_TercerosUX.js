import { test } from '@playwright/test';
import { cerrarSesion360, ingresarAplicacion } from '../../../../../../Funciones/HelpersHgi360PW.js';
import { ejecutarCrudMaestroContable360 } from '../../../../../../Funciones/HelpersMaestrosContable360PW.js';
import { testContable8901Config } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Contable > Maestros > Terceros > Terceros. Grabado en vivo el 13-dic-2026 (empresa 8902): crea el tercero jurídico NIT 900999991 (tipo NI, razón social; el nombre se llena solo), responde No a 'información adicional', edita la razón social y lo elimina.
 */
const MAESTRO = {
    "opcion": "Terceros",
    "grid": "#PnlGridTerceros",
    "btnNuevo": "#BtnNuevoTercero",
    "formulario": "#PnlGestionTerceros",
    "btnGuardar": "#BtnGuardarTercero",
    "btnRefrescar": "#BtnRefreshTerceros",
    "codigo": "900999991",
    "crear": [
        {
            "id": "txtTercero_Id",
            "valor": "900999991"
        },
        {
            "id": "txtTercero_PApellido",
            "valor": "QA TERCERO PRUEBA"
        },
        {
            "id": "txtTercero_Tipo_Id",
            "lookup": "NI"
        }
    ],
    "editar": [
        {
            "id": "txtTercero_PApellido",
            "valor": "QA TERCERO PRUEBA EDITADO"
        }
    ],
    "textoCreado": "QA TERCERO PRUEBA",
    "textoEditado": "QA TERCERO PRUEBA EDITADO"
};

test.describe('Prueba TERCEROS - Test Hgi360 Standard', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testContable8901Config.pagina);
    });

    test('Prueba TERCEROS Test Hgi360 CRUD - Test Hgi360 Standard', async ({ page }) => {
        await ingresarAplicacion(page, testContable8901Config);
        await ejecutarCrudMaestroContable360(page, MAESTRO);
        await cerrarSesion360(page);
    });
});
