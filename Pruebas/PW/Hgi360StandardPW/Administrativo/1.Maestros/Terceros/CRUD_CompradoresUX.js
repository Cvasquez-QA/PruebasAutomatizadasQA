import { test } from '@playwright/test';
import { cerrarSesion360, ingresarAplicacion } from '../../../../../../Funciones/HelpersHgi360PW.js';
import { ejecutarCrudMaestroContable360 } from '../../../../../../Funciones/HelpersMaestrosContable360PW.js';
import { testAdmin8901Config } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Standard (8901): creada el 14-dic-2026 a partir de la versión de POS/PH; pantalla e ids revisados en vivo en 8901 (AutAdmin).
 * POS > Maestros > Terceros > Compradores. Grabado en vivo el 14-dic-2026 (empresa 8902, AutPos): crea el comprador CC 900900900 (campos obligatorios: Tipo Id., Identificación, Nombres, Dirección), edita los apellidos y lo elimina.
 * Usa el CRUD genérico de los maestros React (HelpersMaestrosContable360PW.js), que sirve igual en POS.
 */
const MAESTRO = {
    "opcion": "Compradores",
    "grid": "#PnlgridCompradores",
    "btnNuevo": "#BtnNuevoCompradores",
    "formulario": "#PnlGestionCompradores",
    "btnGuardar": "#BtnGuardarCompradores_btn",
    "codigo": "900900900",
    "crear": [
        {
            "id": "CboTipoId",
            "lookup": "CC"
        },
        {
            "id": "txtIdentificacion",
            "valor": "900900900"
        },
        {
            "id": "TxtNombres",
            "valor": "QA COMPRADOR"
        },
        {
            "id": "txtApellidos",
            "valor": "PRUEBA"
        },
        {
            "id": "TxtDireccion",
            "valor": "CALLE 1 # 2-3"
        },
        {
            "id": "TxtEmail",
            "valor": "qa.comprador@ejemplo.com"
        }
    ],
    "editar": [
        {
            "id": "txtApellidos",
            "valor": "EDITADO"
        }
    ],
    "textoCreado": "QA COMPRADOR",
    "textoEditado": "EDITADO"
};

test.describe('Prueba Compradores Admin - Test Hgi360 Standard', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdmin8901Config.pagina);
    });

    test('Prueba Compradores Admin CRUD - Test Hgi360 Standard', async ({ page }) => {
        await ingresarAplicacion(page, testAdmin8901Config);
        await ejecutarCrudMaestroContable360(page, MAESTRO);
        await cerrarSesion360(page);
    });
});
