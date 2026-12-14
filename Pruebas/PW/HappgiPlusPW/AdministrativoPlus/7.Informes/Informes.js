import {
    test,
    expect,
    ingresarAplicacion,
    cerrarSesion
} from '../../../../../Funciones/HelpersHappgiPW.js';
import { validarInformeHappgi } from '../../../../../Funciones/HelpersPantallasHappgiPW.js';
import { testHappgiAdminConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Administrativo > Informes (diseñador de informes). Revisado en vivo el 14-dic-2026 (empresa 8902, AutAdmin).
 * Valida que cada pantalla cargue sus controles (informe, plantilla, título, fechas, Generar y campos) sin error.
 * No guarda, copia ni borra plantillas.
 */

test.describe('Informes Administrativo - Test Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiAdminConfig.pagina);
    });

    test('Informes Documentos - Test Happgi', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiAdminConfig);
        await validarInformeHappgi(page, 'Documentos', 'IDocumentos');
        await cerrarSesion(page);
    });

    test('Informes Cartera - Test Happgi', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiAdminConfig);
        await validarInformeHappgi(page, 'Cartera', 'ICartera');
        await cerrarSesion(page);
    });

    test('Informes Inventarios - Test Happgi', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiAdminConfig);
        await validarInformeHappgi(page, 'Inventarios', 'IInventarios');
        await cerrarSesion(page);
    });

    test('Informes Pedidos - Test Happgi', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiAdminConfig);
        await validarInformeHappgi(page, 'Pedidos', 'IPedidos');
        await cerrarSesion(page);
    });

    test('Informes Tesoreria - Test Happgi', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiAdminConfig);
        await validarInformeHappgi(page, 'Tesoreria', 'ITesoreria');
        await cerrarSesion(page);
    });

    test('Informes Costos - Test Happgi', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiAdminConfig);
        await validarInformeHappgi(page, 'Costos', 'ICostos');
        await cerrarSesion(page);
    });
});
