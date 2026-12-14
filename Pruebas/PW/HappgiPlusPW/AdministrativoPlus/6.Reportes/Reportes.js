import {
    test,
    expect,
    ingresarAplicacion,
    cerrarSesion
} from '../../../../../Funciones/HelpersHappgiPW.js';
import { generarReportesHappgi, validarPantallaHappgi } from '../../../../../Funciones/HelpersPantallasHappgiPW.js';
import { testHappgiAdminConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Administrativo > Reportes (test.happgi.com, empresa 8902, AutAdmin). Plantillas revisadas en vivo el 14-dic-2026.
 * Genera cada plantilla y valida que el grid responda (filas o "Sin datos") sin error del ERP.
 * Pedidos, Tesorería, Producción y Seguridad no tienen plantillas en 8902: solo se valida que cargue la pantalla.
 * Maestros tiene su propia prueba (Maestros.js).
 */

test.describe('Reportes Administrativo - Test Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiAdminConfig.pagina);
    });

    test('Reportes Documentos - Test Happgi', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiAdminConfig);
        await generarReportesHappgi(page, 'Documentos', ['Documentos', 'Detalle', 'Documentos Pago']);
        await cerrarSesion(page);
    });

    test('Reportes Cartera - Test Happgi', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiAdminConfig);
        await generarReportesHappgi(page, 'Cartera', ['Cartera X Edades', 'Pagos', 'Cartera x Tipo']);
        await cerrarSesion(page);
    });

    test('Reportes Inventarios - Test Happgi', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiAdminConfig);
        await generarReportesHappgi(page, 'Inventarios', ['Saldos', 'Diferencias en Fisico', 'Kardex']);
        await cerrarSesion(page);
    });

    test('Reportes Pedidos - Test Happgi', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiAdminConfig);
        await generarReportesHappgi(page, 'Pedidos', []);
        await cerrarSesion(page);
    });

    test('Reportes Tesoreria - Test Happgi', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiAdminConfig);
        await generarReportesHappgi(page, 'Tesoreria', []);
        await cerrarSesion(page);
    });

    test('Reportes Producción - Test Happgi', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiAdminConfig);
        await generarReportesHappgi(page, 'Producción', []);
        await cerrarSesion(page);
    });

    test('Reportes Costos - Test Happgi', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiAdminConfig);
        await generarReportesHappgi(page, 'Costos', ['Utilidad Operativa']);
        await cerrarSesion(page);
    });

    test('Reportes Seguridad - Test Happgi', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiAdminConfig);
        await generarReportesHappgi(page, 'Seguridad', []);
        await cerrarSesion(page);
    });

    test('Reportes Maestro de Reportes - Test Happgi', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiAdminConfig);
        await validarPantallaHappgi(page, { modulo: 'Reportes', opcion: 'Maestro de Reportes', elementos: ['#gridReportes'] });
        await cerrarSesion(page);
    });
});
