import {
    test,
    expect,
    ingresarAplicacion,
    cerrarSesion
} from '../../../../../Funciones/HelpersHappgiPW.js';
import { generarReportesHappgi } from '../../../../../Funciones/HelpersPantallasHappgiPW.js';
import { testHappgiLiteNominaConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Nómina > Reportes (test.happgi.com, empresa 8901, AutNomina). Revisado en vivo el 14-dic-2026.
 * En Lite 8901 el menú Reportes trae Liquidación, Planilla Pago, Prestaciones, Saldo Contable, Seguridad Social,
 * Certificados y Otros, y ninguna tiene plantillas (Plus 8902 tiene Liquidacion y Prenomina en Liquidación, y además
 * Maestros y Seguridad): se valida que cargue la pantalla (lista de plantillas y Generar) sin error del ERP.
 */

test.describe('Reportes Nomina - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteNominaConfig.pagina);
    });

    test('Reportes Liquidación - Test HappgiLite', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiLiteNominaConfig);
        await generarReportesHappgi(page, 'Liquidación', []);
        await cerrarSesion(page);
    });

    test('Reportes Planilla Pago - Test HappgiLite', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiLiteNominaConfig);
        await generarReportesHappgi(page, 'Planilla Pago', []);
        await cerrarSesion(page);
    });

    test('Reportes Prestaciones - Test HappgiLite', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiLiteNominaConfig);
        await generarReportesHappgi(page, 'Prestaciones', []);
        await cerrarSesion(page);
    });

    test('Reportes Saldo Contable - Test HappgiLite', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiLiteNominaConfig);
        await generarReportesHappgi(page, 'Saldo Contable', []);
        await cerrarSesion(page);
    });

    test('Reportes Seguridad Social - Test HappgiLite', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiLiteNominaConfig);
        await generarReportesHappgi(page, 'Seguridad Social', []);
        await cerrarSesion(page);
    });

    test('Reportes Certificados - Test HappgiLite', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiLiteNominaConfig);
        await generarReportesHappgi(page, 'Certificados', []);
        await cerrarSesion(page);
    });

    test('Reportes Otros - Test HappgiLite', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiLiteNominaConfig);
        await generarReportesHappgi(page, 'Otros', []);
        await cerrarSesion(page);
    });
});
