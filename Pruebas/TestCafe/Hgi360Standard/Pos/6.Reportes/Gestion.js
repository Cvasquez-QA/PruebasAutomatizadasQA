import { cerrarSesion360, ingresarAplicacion, limpiarCacheChromeTestCafe } from '../../../../../Funciones/HelpersHgi360Web.js';
import { generarReportesNomina360 } from '../../../../../Funciones/HelpersPantallasNomina360Web.js';
import { testPosWeb8901Config } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * POS > Reportes > Gestión > Costos. Plantillas revisadas en vivo el 14-dic-2026 (empresa 8902, AutPos).
 * Genera cada plantilla y valida que el grid responda (filas o "No se encontraron datos") sin error del ERP.
 */
fixture `Prueba Reportes Gestion Pos - Test Hgi360 Standard`
    .page(testPosWeb8901Config.pagina)
    .afterEach(async t => {
        await limpiarCacheChromeTestCafe(t);
    });

test('Prueba Reportes Gestion Pos - Test Hgi360 Standard', async t => {
    await ingresarAplicacion(t, testPosWeb8901Config);
    await generarReportesNomina360(t, "Costos", ["Utilidad Operativa"], [], null);
    await cerrarSesion360(t);
});
