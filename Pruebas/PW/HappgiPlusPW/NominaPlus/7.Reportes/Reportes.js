import {
    test,
    expect,
    ingresarAplicacion,
    cerrarSesion
} from '../../../../../Funciones/HelpersHappgiPW.js';
import { generarReportesHappgi } from '../../../../../Funciones/HelpersPantallasHappgiPW.js';
import { testHappgiNominaConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Nómina > Reportes (test.happgi.com, empresa 8902, AutNomina). Revisado en vivo el 14-dic-2026.
 * Planilla Pago, Prestaciones, Saldo Contable, Seguridad Social, Certificados, Otros y Seguridad no tienen plantillas
 * en 8902: se valida que cargue la pantalla (lista de plantillas y Generar) sin error del ERP.
 * Maestros y Liquidación tienen su propia prueba (Mestros/Maestros.js y Nomina/Liquidacion.js).
 */

test.describe('Reportes Nomina - Test Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiNominaConfig.pagina);
    });

    test('Reportes Planilla Pago - Test Happgi', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiNominaConfig);
        await generarReportesHappgi(page, 'Planilla Pago', []);
        await cerrarSesion(page);
    });

    test('Reportes Prestaciones - Test Happgi', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiNominaConfig);
        await generarReportesHappgi(page, 'Prestaciones', []);
        await cerrarSesion(page);
    });

    test('Reportes Saldo Contable - Test Happgi', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiNominaConfig);
        await generarReportesHappgi(page, 'Saldo Contable', []);
        await cerrarSesion(page);
    });

    test('Reportes Seguridad Social - Test Happgi', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiNominaConfig);
        await generarReportesHappgi(page, 'Seguridad Social', []);
        await cerrarSesion(page);
    });

    test('Reportes Certificados - Test Happgi', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiNominaConfig);
        await generarReportesHappgi(page, 'Certificados', []);
        await cerrarSesion(page);
    });

    test('Reportes Otros - Test Happgi', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiNominaConfig);
        await generarReportesHappgi(page, 'Otros', []);
        await cerrarSesion(page);
    });

    test('Reportes Seguridad - Test Happgi', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiNominaConfig);
        await generarReportesHappgi(page, 'Seguridad', []);
        await cerrarSesion(page);
    });
});
