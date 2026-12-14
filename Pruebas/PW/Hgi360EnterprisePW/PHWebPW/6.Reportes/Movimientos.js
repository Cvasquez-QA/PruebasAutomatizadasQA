import { test } from '@playwright/test';
import { cerrarSesion360, ingresarAplicacion } from '../../../../../Funciones/HelpersHgi360PW.js';
import { generarReportesNomina360 } from '../../../../../Funciones/HelpersPantallasNomina360PW.js';
import { testPhConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * PH > Reportes > Movimientos (Documentos y Cartera). Plantillas revisadas en vivo el 14-dic-2026 (empresa 8902, AutPH).
 * Genera cada plantilla y valida que el grid responda (filas o "No se encontraron datos") sin error del ERP.
 */
test.describe('Prueba Reportes Movimientos PH - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPhConfig.pagina);
    });

    test('Prueba Reportes Movimientos PH - Test Hgi360', async ({ page }) => {
        await ingresarAplicacion(page, testPhConfig);
        await generarReportesNomina360(page, "Documentos", ["Documentos", "Detalle", "Documentos Pago", "Consecutivos"], [], "Movimientos");
        await generarReportesNomina360(page, "Cartera", ["Cartera X Edades", "Pagos", "Cartera x Tipo"], [], "Movimientos");
        await cerrarSesion360(page);
    });
});
