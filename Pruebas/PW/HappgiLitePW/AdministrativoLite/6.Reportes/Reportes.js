import {
    test,
    expect,
    ingresarAplicacion,
    cerrarSesion
} from '../../../../../Funciones/HelpersHappgiPW.js';
import { generarReportesHappgi, validarPantallaHappgi } from '../../../../../Funciones/HelpersPantallasHappgiPW.js';
import { testHappgiLiteAdminConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Administrativo > Reportes (test.happgi.com, empresa 8901, AutAdmin). Plantillas revisadas en vivo el 14-dic-2026.
 * Genera cada plantilla y valida que el grid responda (filas o "Sin datos") sin error del ERP.
 * En Lite 8901 solo Documentos e Inventarios (Saldos) tienen plantillas: en el resto solo se valida que cargue la pantalla.
 * Maestros tiene su propia prueba (Maestros.js).
 */

test.describe('Reportes Administrativo - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteAdminConfig.pagina);
    });

    test('Reportes Documentos - Test HappgiLite', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiLiteAdminConfig);
        await generarReportesHappgi(page, 'Documentos', ['Documentos', 'Detalle', 'Documentos Pago']);
        await cerrarSesion(page);
    });

    test('Reportes Cartera - Test HappgiLite', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiLiteAdminConfig);
        await generarReportesHappgi(page, 'Cartera', []);
        await cerrarSesion(page);
    });

    test('Reportes Inventarios - Test HappgiLite', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiLiteAdminConfig);
        await generarReportesHappgi(page, 'Inventarios', ['Saldos']);
        await cerrarSesion(page);
    });

    test('Reportes Pedidos - Test HappgiLite', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiLiteAdminConfig);
        await generarReportesHappgi(page, 'Pedidos', []);
        await cerrarSesion(page);
    });

    test('Reportes Tesoreria - Test HappgiLite', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiLiteAdminConfig);
        await generarReportesHappgi(page, 'Tesoreria', []);
        await cerrarSesion(page);
    });

    test('Reportes Producción - Test HappgiLite', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiLiteAdminConfig);
        await generarReportesHappgi(page, 'Producción', []);
        await cerrarSesion(page);
    });

    test('Reportes Costos - Test HappgiLite', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiLiteAdminConfig);
        await generarReportesHappgi(page, 'Costos', []);
        await cerrarSesion(page);
    });

    test('Reportes Seguridad - Test HappgiLite', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiLiteAdminConfig);
        await generarReportesHappgi(page, 'Seguridad', []);
        await cerrarSesion(page);
    });

});
