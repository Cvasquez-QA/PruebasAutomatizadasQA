import { test } from '@playwright/test';
import { cerrarSesion360, ingresarAplicacion } from '../../../../../Funciones/HelpersHgi360PW.js';
import { validarPantallaNomina360 } from '../../../../../Funciones/HelpersPantallasNomina360PW.js';
import { testPosWeb8901Config } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * POS > Facturación Electrónica > Adquiriente. Revisado en vivo el 14-dic-2026 (empresa 8902, AutPos).
 * Prueba de humo: abre Adquiriente y valida las pestañas Recepción, Gestionar y Procesados, el filtro de tipo de documento y la grilla. No consulta la DIAN ni gestiona documentos.
 * Usa validarPantallaNomina360 (HelpersPantallasNomina360PW.js): abre cualquier módulo > opción del menú de tarjetas.
 */
const PANTALLAS = [
    {
        "modulo": "Facturación Electrónica",
        "opcion": "Adquiriente",
        "titulo": "Consulte y gestione sus documentos de adquiriente",
        "elementos": [
            "#tabs_documentos_adquiriente_recepcion",
            "#tabs_documentos_adquiriente_gestionar",
            "#tabs_documentos_adquiriente_procesados",
            "#ConsultaDocumentos_Adquiriente_Tipo_Documento",
            "#GridDocumentosAdquiriente"
        ]
    }
];

test.describe('Prueba Adquiriente Pos - Test Hgi360 Standard', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPosWeb8901Config.pagina);
    });

    test('Prueba Adquiriente Pos - Test Hgi360 Standard', async ({ page }) => {
        await ingresarAplicacion(page, testPosWeb8901Config);
        for (const pantalla of PANTALLAS) {
            await validarPantallaNomina360(page, pantalla);
        }
        await cerrarSesion360(page);
    });
});
