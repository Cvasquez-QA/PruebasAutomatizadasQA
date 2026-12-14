import { test } from '@playwright/test';
import { cerrarSesion360, ingresarAplicacion } from '../../../../../Funciones/HelpersHgi360PW.js';
import { validarPantallaNomina360 } from '../../../../../Funciones/HelpersPantallasNomina360PW.js';
import { testPhConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * PH > Facturación Electrónica > Facturador. Revisado en vivo el 14-dic-2026 (empresa 8902, AutPH).
 * Prueba de humo: abre el Facturador y valida transacción, pestañas Envío/Consulta y botones; no consulta ni envía a la DIAN.
 * Usa validarPantallaNomina360 (HelpersPantallasNomina360PW.js): abre cualquier módulo > opción del menú de tarjetas.
 */
const PANTALLAS = [
    {
        "modulo": "Facturación Electrónica",
        "opcion": "Facturador",
        "titulo": "Consulte y envíe sus documentos electrónicos",
        "elementos": [
            "#Documentos_Electronicos_Transaccion",
            "#tabs_documento_Envio",
            "#tabs_documento_Consulta",
            "#BtnConsultarDocumentosElectronicos",
            "#BtnEnvioDian"
        ]
    }
];

test.describe('Prueba Facturador PH - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPhConfig.pagina);
    });

    test('Prueba Facturador PH - Test Hgi360', async ({ page }) => {
        await ingresarAplicacion(page, testPhConfig);
        for (const pantalla of PANTALLAS) {
            await validarPantallaNomina360(page, pantalla);
        }
        await cerrarSesion360(page);
    });
});
