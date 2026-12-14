import {
    test,
    expect,
    ingresarAplicacion,
    cerrarSesion
} from '../../../../../Funciones/HelpersHappgiPW.js';
import { validarInformeHappgi } from '../../../../../Funciones/HelpersPantallasHappgiPW.js';
import { testHappgiLiteAdminConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Administrativo > Informes (diseñador de informes). Happgi Lite solo tiene Informes > Documentos. Revisado en vivo el 14-dic-2026 (empresa 8901, AutAdmin).
 * Valida que cada pantalla cargue sus controles (informe, plantilla, título, fechas, Generar y campos) sin error.
 * No guarda, copia ni borra plantillas.
 */

test.describe('Informes Administrativo - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteAdminConfig.pagina);
    });

    test('Informes Documentos - Test HappgiLite', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiLiteAdminConfig);
        await validarInformeHappgi(page, 'Documentos', 'IDocumentos');
        await cerrarSesion(page);
    });





});
