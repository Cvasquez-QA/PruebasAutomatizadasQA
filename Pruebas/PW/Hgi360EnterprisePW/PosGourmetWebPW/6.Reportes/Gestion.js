import { test } from '@playwright/test';
import { cerrarSesion360, ingresarAplicacion } from '../../../../../Funciones/HelpersHgi360PW.js';
import { generarReportesNomina360 } from '../../../../../Funciones/HelpersPantallasNomina360PW.js';
import { testGourmetConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * POS Gourmet > Reportes > Gestión > Costos. Plantillas revisadas en vivo el 14-dic-2026 (empresa 8902, AutGourmet).
 * Genera cada plantilla y valida que el grid responda (filas o "No se encontraron datos") sin error del ERP.
 */
test.describe('Prueba Reportes Gestion Gourmet - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testGourmetConfig.pagina);
    });

    test('Prueba Reportes Gestion Gourmet - Test Hgi360', async ({ page }) => {
        await ingresarAplicacion(page, testGourmetConfig);
        await generarReportesNomina360(page, "Costos", ["Utilidad Operativa"], [], null);
        await cerrarSesion360(page);
    });
});
