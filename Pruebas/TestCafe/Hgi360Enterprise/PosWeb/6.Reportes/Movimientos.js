import { cerrarSesion360, ingresarAplicacion, limpiarCacheChromeTestCafe } from '../../../../../Funciones/HelpersHgi360Web.js';
import { generarReportesNomina360 } from '../../../../../Funciones/HelpersPantallasNomina360Web.js';
import { testPosWebConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * POS > Reportes > Movimientos (Documentos, Punto de Venta, Inventarios, Cartera). Plantillas revisadas en vivo el 14-dic-2026 (empresa 8902, AutPos).
 * Genera cada plantilla y valida que el grid responda (filas o "No se encontraron datos") sin error del ERP.
 */
fixture `Prueba Reportes Movimientos Pos - Test Hgi360`
    .page(testPosWebConfig.pagina)
    .afterEach(async t => {
        await limpiarCacheChromeTestCafe(t);
    });

test('Prueba Reportes Movimientos Pos - Test Hgi360', async t => {
    await ingresarAplicacion(t, testPosWebConfig);
    await generarReportesNomina360(t, "Documentos", ["Documentos", "Detalle", "Documentos Pago", "Formas de Pago"], [], null);
    await generarReportesNomina360(t, "Punto de Venta", ["Denominacion", "Caja", "Cuadre de Caja"], [], null);
    await generarReportesNomina360(t, "Inventarios", ["Saldos", "Diferencias en Fisico", "Kardex", "Movimiento"], [], null);
    await generarReportesNomina360(t, "Cartera", ["Cartera X Edades", "Pagos"], [], null);
    await cerrarSesion360(t);
});
