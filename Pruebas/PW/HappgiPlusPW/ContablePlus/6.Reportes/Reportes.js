import {
    test,
    expect,
    ingresarAplicacion,
    cerrarSesion
} from '../../../../../Funciones/HelpersHappgiPW.js';
import { generarReportesHappgi } from '../../../../../Funciones/HelpersPantallasHappgiPW.js';
import { testHappgiContableConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Contable > Reportes (test.happgi.com, empresa 8902, AutContable). Plantillas revisadas en vivo el 14-dic-2026.
 * Genera cada plantilla y valida que el grid responda (filas o "Sin datos") sin error del ERP.
 * Administrativos, Tributarios y Seguridad no tienen plantillas en 8902: solo se valida que cargue la pantalla.
 * Maestros (Plan Contable, Terceros) tiene su propia prueba (Maestros.js).
 */

test.describe('Reportes Contable - Test Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiContableConfig.pagina);
    });

    test('Reportes Contables - Test Happgi', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiContableConfig);
        await generarReportesHappgi(page, 'Contables', ['Balance de Prueba', 'Auxiliar']);
        await cerrarSesion(page);
    });

    test('Reportes Administrativos - Test Happgi', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiContableConfig);
        await generarReportesHappgi(page, 'Administrativos', []);
        await cerrarSesion(page);
    });

    test('Reportes Tributarios - Test Happgi', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiContableConfig);
        await generarReportesHappgi(page, 'Tributarios', []);
        await cerrarSesion(page);
    });

    test('Reportes Seguridad - Test Happgi', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiContableConfig);
        await generarReportesHappgi(page, 'Seguridad', []);
        await cerrarSesion(page);
    });
});
