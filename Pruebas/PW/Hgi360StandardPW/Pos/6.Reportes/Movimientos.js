import { test } from '@playwright/test';
import { cerrarSesion360, ingresarAplicacion } from '../../../../../Funciones/HelpersHgi360PW.js';
import { generarReportesNomina360 } from '../../../../../Funciones/HelpersPantallasNomina360PW.js';
import { testPosWeb8901Config } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * POS > Reportes > Movimientos (Documentos, Punto de Venta, Inventarios, Cartera). Plantillas revisadas en vivo el 14-dic-2026 (empresa 8902, AutPos).
 * Genera cada plantilla y valida que el grid responda (filas o "No se encontraron datos") sin error del ERP.
 */
test.describe('Prueba Reportes Movimientos Pos - Test Hgi360 Standard', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPosWeb8901Config.pagina);
    });

    test('Prueba Reportes Movimientos Pos - Test Hgi360 Standard', async ({ page }) => {
        await ingresarAplicacion(page, testPosWeb8901Config);
        await generarReportesNomina360(page, "Documentos", ["Documentos", "Detalle", "Documentos Pago", "Formas de Pago"], [], null);
        await generarReportesNomina360(page, "Punto de Venta", ["Denominacion", "Caja", "Cuadre de Caja"], [], null);
        await generarReportesNomina360(page, "Inventarios", ["Saldos", "Diferencias en Fisico", "Kardex", "Movimiento"], [], null);
        await generarReportesNomina360(page, "Cartera", ["Cartera X Edades", "Pagos"], [], null);
        await cerrarSesion360(page);
    });
});
