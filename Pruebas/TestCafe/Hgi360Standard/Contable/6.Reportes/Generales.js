import { cerrarSesion360, ingresarAplicacion, limpiarCacheChromeTestCafe } from '../../../../../Funciones/HelpersHgi360Web.js';
import { generarReportesNomina360 } from '../../../../../Funciones/HelpersPantallasNomina360Web.js';
import { testContable8901Config } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Contable > Reportes > Generales (Contables, Administrativos, Tributarios). Plantillas leídas en vivo el 14-dic-2026 (8901, AutContable).
 * Genera cada plantilla y valida que el grid responda (filas o "No se encontraron datos") sin error del ERP.
 */
fixture `Prueba Reportes Generales Contable - Test Hgi360 Standard`
    .page(testContable8901Config.pagina)
    .afterEach(async t => {
        await limpiarCacheChromeTestCafe(t);
    });

test('Prueba Reportes Generales Contable - Test Hgi360 Standard', async t => {
    await ingresarAplicacion(t, testContable8901Config);
    await generarReportesNomina360(t, "Contables", ["Balance de Prueba", "Inventario y Balance", "Libro Mayor", "Auxiliar", "Caja Diario", "Comprobante Diario", "Cuenta y Razon"], [], null);
    await generarReportesNomina360(t, "Administrativos", ["Consecutivos", "Diferidos", "Documentos", "Documentos Año"], [], null);
    await generarReportesNomina360(t, "Tributarios", ["Bases"], [], null);
    await cerrarSesion360(t);
});
