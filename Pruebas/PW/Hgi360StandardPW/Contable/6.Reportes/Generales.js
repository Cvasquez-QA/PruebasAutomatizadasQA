import { test } from '@playwright/test';
import { cerrarSesion360, ingresarAplicacion } from '../../../../../Funciones/HelpersHgi360PW.js';
import { generarReportesNomina360 } from '../../../../../Funciones/HelpersPantallasNomina360PW.js';
import { testContable8901Config } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Contable > Reportes > Generales (Contables, Administrativos, Tributarios). Plantillas leídas en vivo el 14-dic-2026 (8901, AutContable).
 * Genera cada plantilla y valida que el grid responda (filas o "No se encontraron datos") sin error del ERP.
 */
test.describe('Prueba Reportes Generales Contable - Test Hgi360 Standard', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testContable8901Config.pagina);
    });

    test('Prueba Reportes Generales Contable - Test Hgi360 Standard', async ({ page }) => {
        await ingresarAplicacion(page, testContable8901Config);
        await generarReportesNomina360(page, "Contables", ["Balance de Prueba", "Inventario y Balance", "Libro Mayor", "Auxiliar", "Caja Diario", "Comprobante Diario", "Cuenta y Razon"], [], null);
        await generarReportesNomina360(page, "Administrativos", ["Consecutivos", "Diferidos", "Documentos", "Documentos Año"], [], null);
        await generarReportesNomina360(page, "Tributarios", ["Bases"], [], null);
        await cerrarSesion360(page);
    });
});
