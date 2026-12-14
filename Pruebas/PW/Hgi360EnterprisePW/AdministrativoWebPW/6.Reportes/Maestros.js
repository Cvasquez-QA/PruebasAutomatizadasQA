import { test } from '@playwright/test';
import { cerrarSesion360, ingresarAplicacion } from '../../../../../Funciones/HelpersHgi360PW.js';
import { generarReportesNomina360 } from '../../../../../Funciones/HelpersPantallasNomina360PW.js';
import { testAdminConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Administrativo > Reportes. Plantillas revisadas en vivo el 14-dic-2026 (empresa 8902, AutAdmin).
 * Genera cada plantilla y valida que el grid responda (filas o "No se encontraron datos") sin error del ERP.
 * Usa generarReportesNomina360 (HelpersPantallasNomina360): sirve para cualquier módulo.
 * Reemplaza la versión vieja (plantillas por posición nth y "Sin datos").
 */
test.describe('Prueba Reportes Maestros Admin - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('Prueba Reportes Maestros Admin - Test Hgi360', async ({ page }) => {
        await ingresarAplicacion(page, testAdminConfig);
        await generarReportesNomina360(page, "Maestros", ["Indicadores", "Terceros", "Productos"], [], null);
        await cerrarSesion360(page);
    });
});
