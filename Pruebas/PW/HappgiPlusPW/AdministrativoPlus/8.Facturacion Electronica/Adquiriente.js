import {
    test,
    expect,
    ingresarAplicacion,
    cerrarSesion
} from '../../../../../Funciones/HelpersHappgiPW.js';
import { validarPantallaHappgi } from '../../../../../Funciones/HelpersPantallasHappgiPW.js';
import { testHappgiAdminConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Facturación Electrónica > Adquiriente (documentos recibidos). Revisado en vivo el 14-dic-2026 (empresa 8902, AutAdmin).
 * Valida las pestañas Recepción, Gestionar y Procesados y los controles de consulta sin error.
 * No consulta a la DIAN ni elimina documentos.
 */

test.describe('Facturación Electrónica Adquiriente - Test Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiAdminConfig.pagina);
    });

    test('Adquiriente pestañas - Test Happgi', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiAdminConfig);
        await validarPantallaHappgi(page, {
            modulo: 'Facturación Electrónica',
            opcion: 'Adquiriente',
            elementos: ['#tabs_documentos_adquiriente_recepcion', '#ConsultaDocumentos_Adquiriente_Tipo_Documento', '#ButtonAdquirienteConsultarDocFE', '#GridDocumentosAdquiriente'],
            despues: async p => {
                for (const pestana of ['gestionar', 'procesados', 'recepcion']) {
                    await p.locator(`#tabs_documentos_adquiriente_${pestana}`).first().click();
                    await p.waitForTimeout(1500);
                    await expect(p.locator(`#tabs_documentos_adquiriente_content_${pestana}`).first(), `No abrió la pestaña ${pestana}`).toBeVisible({ timeout: 15000 });
                }
            }
        });
        await cerrarSesion(page);
    });
});
