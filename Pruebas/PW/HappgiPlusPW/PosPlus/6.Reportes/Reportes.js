import {
    test,
    expect,
    ingresarAplicacion,
    cerrarSesion
} from '../../../../../Funciones/HelpersHappgiPW.js';
import { generarReportesHappgi } from '../../../../../Funciones/HelpersPantallasHappgiPW.js';
import { testHappgiPosConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * POS > Reportes (test.happgi.com, empresa 8902, AutPos). Plantillas revisadas en vivo el 14-dic-2026.
 * Genera cada plantilla y valida que el grid responda (filas o "Sin datos") sin error del ERP.
 * Punto de Venta y Seguridad no tienen plantillas en 8902: solo se valida que cargue la pantalla.
 */

test.describe('Reportes POS - Test Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiPosConfig.pagina);
    });

    test('Reportes Maestros - Test Happgi', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiPosConfig);
        await generarReportesHappgi(page, 'Maestros', ['Terceros', 'Productos']);
        await cerrarSesion(page);
    });

    test('Reportes Documentos - Test Happgi', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiPosConfig);
        await generarReportesHappgi(page, 'Documentos', ['Documentos', 'Detalle', 'Documentos Pago']);
        await cerrarSesion(page);
    });

    test('Reportes Punto de Venta - Test Happgi', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiPosConfig);
        await generarReportesHappgi(page, 'Punto de Venta', []);
        await cerrarSesion(page);
    });

    test('Reportes Inventarios - Test Happgi', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiPosConfig);
        await generarReportesHappgi(page, 'Inventarios', ['Saldos', 'Diferencias en Fisico', 'Kardex']);
        await cerrarSesion(page);
    });

    test('Reportes Cartera - Test Happgi', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiPosConfig);
        await generarReportesHappgi(page, 'Cartera', ['Cartera X Edades']);
        await cerrarSesion(page);
    });

    test('Reportes Costos - Test Happgi', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiPosConfig);
        await generarReportesHappgi(page, 'Costos', ['Utilidad Operativa']);
        await cerrarSesion(page);
    });

    test('Reportes Seguridad - Test Happgi', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiPosConfig);
        await generarReportesHappgi(page, 'Seguridad', []);
        await cerrarSesion(page);
    });
});
