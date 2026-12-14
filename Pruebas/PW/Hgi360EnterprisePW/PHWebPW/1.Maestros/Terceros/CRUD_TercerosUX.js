import { test } from '@playwright/test';
import { cerrarSesion360, ingresarAplicacion } from '../../../../../../Funciones/HelpersHgi360PW.js';
import { ejecutarCrudMaestroContable360 } from '../../../../../../Funciones/HelpersMaestrosContable360PW.js';
import { testPhConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * PH > Maestros > Terceros > Terceros. Mismo formulario que el Contable (grabado en vivo el 13-dic-2026; ids revisados en PH el 14-dic-2026): crea el tercero jurídico NIT 900999993 (tipo NI), responde No a "información adicional", edita la razón social y lo elimina. Usa un NIT distinto al del Contable (900999991) porque ambos corren en la empresa 8902.
 * Usa el CRUD genérico de los maestros React (HelpersMaestrosContable360PW.js), que sirve igual en PH.
 */
const MAESTRO = {
    "opcion": "Terceros",
    "grid": "#PnlGridTerceros",
    "btnNuevo": "#BtnNuevoTercero",
    "formulario": "#PnlGestionTerceros",
    "btnGuardar": "#BtnGuardarTercero",
    "btnRefrescar": "#BtnRefreshTerceros",
    "codigo": "900999993",
    "crear": [
        {
            "id": "txtTercero_Id",
            "valor": "900999993"
        },
        {
            "id": "txtTercero_PApellido",
            "valor": "QA TERCERO PH PRUEBA"
        },
        {
            "id": "txtTercero_Tipo_Id",
            "lookup": "NI"
        }
    ],
    "editar": [
        {
            "id": "txtTercero_PApellido",
            "valor": "QA TERCERO PH EDITADO"
        }
    ],
    "textoCreado": "QA TERCERO PH PRUEBA",
    "textoEditado": "QA TERCERO PH EDITADO"
};

test.describe('Prueba Terceros PH - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPhConfig.pagina);
    });

    test('Prueba Terceros PH CRUD - Test Hgi360', async ({ page }) => {
        await ingresarAplicacion(page, testPhConfig);
        await ejecutarCrudMaestroContable360(page, MAESTRO);
        await cerrarSesion360(page);
    });
});
