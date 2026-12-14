import {
    test,
    expect,
    ingresarAplicacion,
    cerrarSesion
} from '../../../../../Funciones/HelpersHappgiPW.js';
import { generarReportesHappgi } from '../../../../../Funciones/HelpersPantallasHappgiPW.js';
import { testHappgiLiteContableConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Contable > Reportes (test.happgi.com, empresa 8901, AutContable). Plantillas revisadas en vivo el 14-dic-2026.
 * Genera cada plantilla y valida que el grid responda (filas o "Sin datos") sin error del ERP.
 * En Lite 8901 Contables, Administrativos, Tributarios y Seguridad no tienen plantillas (en Plus, Contables trae
 * Balance de Prueba y Auxiliar): solo se valida que cargue la pantalla. Maestros (solo Terceros en 8901) tiene su
 * propia prueba (Maestros.js).
 */

test.describe('Reportes Contable - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteContableConfig.pagina);
    });

    test('Reportes Contables - Test HappgiLite', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiLiteContableConfig);
        await generarReportesHappgi(page, 'Contables', []);
        await cerrarSesion(page);
    });

    test('Reportes Administrativos - Test HappgiLite', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiLiteContableConfig);
        await generarReportesHappgi(page, 'Administrativos', []);
        await cerrarSesion(page);
    });

    test('Reportes Tributarios - Test HappgiLite', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiLiteContableConfig);
        await generarReportesHappgi(page, 'Tributarios', []);
        await cerrarSesion(page);
    });

    test('Reportes Seguridad - Test HappgiLite', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiLiteContableConfig);
        await generarReportesHappgi(page, 'Seguridad', []);
        await cerrarSesion(page);
    });
});
