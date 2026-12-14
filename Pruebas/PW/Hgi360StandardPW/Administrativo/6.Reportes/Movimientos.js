import { test } from '@playwright/test';
import { cerrarSesion360, ingresarAplicacion } from '../../../../../Funciones/HelpersHgi360PW.js';
import { generarReportesNomina360 } from '../../../../../Funciones/HelpersPantallasNomina360PW.js';
import { testAdmin8901Config } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Administrativo > Reportes. Plantillas revisadas en vivo el 14-dic-2026 (empresa 8902, AutAdmin).
 * Standard (8901): portada desde Enterprise el 14-dic-2026; menú, ids, datos y plantillas revisados en vivo en 8901 (AutAdmin).
 * Genera cada plantilla y valida que el grid responda (filas o "No se encontraron datos") sin error del ERP.
 * Usa generarReportesNomina360 (HelpersPantallasNomina360): sirve para cualquier módulo.
 */
test.describe('Prueba Reportes Movimientos Admin - Test Hgi360 Standard', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdmin8901Config.pagina);
    });

    test('Prueba Reportes Movimientos Admin - Test Hgi360 Standard', async ({ page }) => {
        await ingresarAplicacion(page, testAdmin8901Config);
        await generarReportesNomina360(page, "Documentos", ["Documentos", "Detalle", "Documentos Pago", "Consecutivos"], [], null);
        await generarReportesNomina360(page, "Cartera", ["Cartera X Edades", "Pagos", "Cartera x Tipo"], [], null);
        await generarReportesNomina360(page, "Inventarios", ["Maximos y Minimos", "Saldos", "Diferencias en Fisico", "Kardex", "Rotación de Inventario", "Saldos Vs Pedidos", "Ensamble", "Movimiento"], [], null);
        await generarReportesNomina360(page, "Pedidos", ["Pedidos Pendientes"], [], null);
        await generarReportesNomina360(page, "Tesoreria", ["Pagos Banco", "Bancos", "Consecutivos"], [], null);
        await generarReportesNomina360(page, "Producción", ["Explosion de Materiales"], [], null);
        await cerrarSesion360(page);
    });
});
