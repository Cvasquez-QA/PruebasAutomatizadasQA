import {
    test,
    expect,
    ingresarAplicacion,
    cerrarSesion
} from '../../../../../Funciones/HelpersHappgiPW.js';
import { validarPantallaHappgi } from '../../../../../Funciones/HelpersPantallasHappgiPW.js';
import { testHappgiAdminConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Administrativo > Utilitarios. Revisado en vivo el 14-dic-2026 (empresa 8902, AutAdmin).
 * Prueba de humo: abre cada pantalla y valida sus controles principales sin error. No consulta ni genera planos
 * de dispersión, no ejecuta utilidades generales y no activa documentos.
 */

test.describe('Utilitarios Administrativo - Test Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiAdminConfig.pagina);
    });

    test('Utilitarios Dispersión de Fondos - Test Happgi', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiAdminConfig);
        await validarPantallaHappgi(page, { modulo: 'Utilitarios', opcion: 'Dispersión de Fondos', elementos: ['#frmDispersionFondosAd', '#txt_lista_DispersionFondoAd_Banco', '#BtnConsultarDispersionFondosAd', '#dispersionFondoAd_GridConsignacionElectronica'] });
        await cerrarSesion(page);
    });

    test('Utilitarios Generales - Test Happgi', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiAdminConfig);
        await validarPantallaHappgi(page, { modulo: 'Utilitarios', opcion: 'Generales', elementos: ['#TxtUtilidadesGenerales_Utilidad', '#BtnUtilidadesGenerales_Ejecutar'] });
        await cerrarSesion(page);
    });

    test('Utilitarios Activar - Test Happgi', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiAdminConfig);
        await validarPantallaHappgi(page, { modulo: 'Utilitarios', opcion: 'Activar', elementos: ['#frmActivarDocumentos', '#txtActivarDocumentos_Transaccion', '#txtActivarDocumentos_DocumentoI', '#txtActivarDocumentos_DocumentoF', '#BtnActivarDocumentos_Aceptar'] });
        await cerrarSesion(page);
    });
});
