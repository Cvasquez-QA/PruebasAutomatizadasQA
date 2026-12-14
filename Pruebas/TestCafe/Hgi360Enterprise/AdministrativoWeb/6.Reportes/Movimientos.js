import { cerrarSesion360, ingresarAplicacion, limpiarCacheChromeTestCafe } from '../../../../../Funciones/HelpersHgi360Web.js';
import { generarReportesNomina360 } from '../../../../../Funciones/HelpersPantallasNomina360Web.js';
import { testAdminConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Administrativo > Reportes. Plantillas revisadas en vivo el 14-dic-2026 (empresa 8902, AutAdmin).
 * Genera cada plantilla y valida que el grid responda (filas o "No se encontraron datos") sin error del ERP.
 * Usa generarReportesNomina360 (HelpersPantallasNomina360): sirve para cualquier módulo.
 */
fixture `Prueba Reportes Movimientos Admin - Test Hgi360`
    .page(testAdminConfig.pagina)
    .afterEach(async t => {
        await limpiarCacheChromeTestCafe(t);
    });

test('Prueba Reportes Movimientos Admin - Test Hgi360', async t => {
    await ingresarAplicacion(t, testAdminConfig);
    await generarReportesNomina360(t, "Documentos", ["Documentos", "Detalle", "Documentos Pago", "Consecutivos"], [], null);
    await generarReportesNomina360(t, "Cartera", ["Cartera X Edades", "Pagos", "Cartera x Tipo"], [], null);
    await generarReportesNomina360(t, "Inventarios", ["Maximos y Minimos", "Saldos", "Diferencias en Fisico", "Kardex", "Rotación de Inventario", "Ultimo Costo", "Saldos Vs Pedidos", "Ensamble", "Movimiento"], [], null);
    await generarReportesNomina360(t, "Pedidos", ["Pedidos Pendientes"], [], null);
    await generarReportesNomina360(t, "Tesoreria", ["Pagos Banco", "Bancos", "Consecutivos"], [], null);
    await generarReportesNomina360(t, "Producción", ["Producción Vs Ensamble", "Explosion de Materiales"], [], null);
    await cerrarSesion360(t);
});
