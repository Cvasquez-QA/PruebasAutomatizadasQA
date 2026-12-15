import { test } from '@playwright/test';
import { cerrarSesion360, ingresarAplicacion } from '../../../../../../Funciones/HelpersHgi360PW.js';
import { ejecutarCrudMaestroContable360 } from '../../../../../../Funciones/HelpersMaestrosContable360PW.js';
import { testContable8901Config } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Contable > Maestros > Configuración > Comprobantes. Grabado en vivo el 13-dic-2026 (empresa 8902): crea QA99 con Maneja Consecutivo, edita la descripción y lo elimina.
 */
const MAESTRO = {
    "opcion": "Comprobantes",
    "grid": "#PnlMaestroGridComprobantes",
    "btnNuevo": "#BtnNuevoComprobante",
    "formulario": "#PnlMaestroGestionComprobantes",
    "btnGuardar": "#BtnGuardarComprobante",
    "codigo": "QA99",
    "crear": [
        {
            "id": "txtMaestroComprobante_Codigo",
            "valor": "QA99"
        },
        {
            "id": "txtMaestroComprobante_Descripcion",
            "valor": "PRUEBA QA COMPROBANTE"
        },
        {
            "id": "txtMaestroComprobante_ControlConsecutivo",
            "check": true
        }
    ],
    "editar": [
        {
            "id": "txtMaestroComprobante_Descripcion",
            "valor": "PRUEBA QA COMPROBANTE EDITADO"
        }
    ],
    "textoCreado": "PRUEBA QA COMPROBANTE",
    "textoEditado": "PRUEBA QA COMPROBANTE EDITADO"
};

test.describe('Prueba COMPROBANTES - Test Hgi360 Standard', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testContable8901Config.pagina);
    });

    test('Prueba COMPROBANTES Test Hgi360 CRUD - Test Hgi360 Standard', async ({ page }) => {
        await ingresarAplicacion(page, testContable8901Config);
        await ejecutarCrudMaestroContable360(page, MAESTRO);
        await cerrarSesion360(page);
    });
});
