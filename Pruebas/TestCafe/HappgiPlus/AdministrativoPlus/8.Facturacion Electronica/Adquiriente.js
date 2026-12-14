import { Selector } from 'testcafe';
import {
    ingresarAplicacion,
    cerrarSesion
} from '../../../../../Funciones/HelpersHappgi.js';
import { validarPantallaHappgi } from '../../../../../Funciones/HelpersPantallasHappgi.js';
import { testHappgiAdminConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Facturación Electrónica > Adquiriente (documentos recibidos). Revisado en vivo el 14-dic-2026 (empresa 8902, AutAdmin).
 * Valida las pestañas Recepción, Gestionar y Procesados y los controles de consulta sin error.
 * No consulta a la DIAN ni elimina documentos.
 */

fixture `Facturación Electrónica Adquiriente - Test Happgi`
    .page(testHappgiAdminConfig.pagina);

test('Adquiriente pestañas - Test Happgi', async t => {
    await ingresarAplicacion(t, testHappgiAdminConfig);
    await validarPantallaHappgi(t, {
        modulo: 'Facturación Electrónica',
        opcion: 'Adquiriente',
        elementos: ['#tabs_documentos_adquiriente_recepcion', '#ConsultaDocumentos_Adquiriente_Tipo_Documento', '#ButtonAdquirienteConsultarDocFE', '#GridDocumentosAdquiriente'],
        despues: async tt => {
            for (const pestana of ['gestionar', 'procesados', 'recepcion']) {
                await tt
                    .click(`#tabs_documentos_adquiriente_${pestana}`)
                    .wait(1500)
                    .expect(Selector(`#tabs_documentos_adquiriente_content_${pestana}`).filterVisible().exists).ok(`No abrió la pestaña ${pestana}`, { timeout: 15000 });
            }
        }
    });
    await cerrarSesion(t);
});
