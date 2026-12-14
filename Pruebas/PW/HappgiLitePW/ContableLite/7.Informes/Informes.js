import {
    test,
    expect,
    ingresarAplicacion,
    cerrarSesion
} from '../../../../../Funciones/HelpersHappgiPW.js';
import { validarInformeHappgi } from '../../../../../Funciones/HelpersPantallasHappgiPW.js';
import { testHappgiLiteContableConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Contable > Informes (diseñador de informes). Revisado en vivo el 14-dic-2026 (empresa 8901, AutContable).
 * Valida que cada pantalla cargue sus controles (informe, plantilla, título, fechas, Generar y campos) sin error.
 * No guarda, copia ni borra plantillas.
 */

test.describe('Informes Contable - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteContableConfig.pagina);
    });

    test('Informes Contables - Test HappgiLite', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiLiteContableConfig);
        await validarInformeHappgi(page, 'Informes Contables', 'IContables');
        await cerrarSesion(page);
    });

    test('Informes Tributarios - Test HappgiLite', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiLiteContableConfig);
        await validarInformeHappgi(page, 'Informes Tributarios', 'ITributarios');
        await cerrarSesion(page);
    });
});
