import { cerrarSesion360, ingresarAplicacion, limpiarCacheChromeTestCafe } from '../../../../../Funciones/HelpersHgi360Web.js';
import { generarReportesNomina360 } from '../../../../../Funciones/HelpersPantallasNomina360Web.js';
import { testGourmetConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * POS Gourmet > Reportes > Movimientos (Documentos, Punto de Venta, Inventarios; Gourmet no tiene Cartera). Plantillas revisadas en vivo el 14-dic-2026 (empresa 8902, AutGourmet).
 * Genera cada plantilla y valida que el grid responda (filas o "No se encontraron datos") sin error del ERP.
 */
fixture `Prueba Reportes Movimientos Gourmet - Test Hgi360`
    .page(testGourmetConfig.pagina)
    .afterEach(async t => {
        await limpiarCacheChromeTestCafe(t);
    });

test('Prueba Reportes Movimientos Gourmet - Test Hgi360', async t => {
    await ingresarAplicacion(t, testGourmetConfig);
    await generarReportesNomina360(t, "Documentos", ["Documentos", "Detalle", "Documentos Pago", "Formas de Pago"], [], null);
    await generarReportesNomina360(t, "Punto de Venta", ["Denominacion", "Caja", "Cuadre de Caja"], [], null);
    await generarReportesNomina360(t, "Inventarios", ["Saldos", "Diferencias en Fisico", "Kardex", "Movimiento"], [], null);
    await cerrarSesion360(t);
});
