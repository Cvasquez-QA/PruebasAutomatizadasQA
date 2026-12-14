import { cerrarSesion360, ingresarAplicacion, limpiarCacheChromeTestCafe } from '../../../../../Funciones/HelpersHgi360Web.js';
import { generarReportesNomina360 } from '../../../../../Funciones/HelpersPantallasNomina360Web.js';
import { testGourmetConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * POS Gourmet > Reportes > Gestión > Costos. Plantillas revisadas en vivo el 14-dic-2026 (empresa 8902, AutGourmet).
 * Genera cada plantilla y valida que el grid responda (filas o "No se encontraron datos") sin error del ERP.
 */
fixture `Prueba Reportes Gestion Gourmet - Test Hgi360`
    .page(testGourmetConfig.pagina)
    .afterEach(async t => {
        await limpiarCacheChromeTestCafe(t);
    });

test('Prueba Reportes Gestion Gourmet - Test Hgi360', async t => {
    await ingresarAplicacion(t, testGourmetConfig);
    await generarReportesNomina360(t, "Costos", ["Utilidad Operativa"], [], null);
    await cerrarSesion360(t);
});
