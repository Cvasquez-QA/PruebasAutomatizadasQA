import { cerrarSesion360, ingresarAplicacion, limpiarCacheChromeTestCafe } from '../../../../../Funciones/HelpersHgi360Web.js';
import { generarReportesNomina360 } from '../../../../../Funciones/HelpersPantallasNomina360Web.js';
import { testPhConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * PH > Reportes > Sistema > Seguridad. Plantillas revisadas en vivo el 14-dic-2026 (empresa 8902, AutPH).
 * Genera cada plantilla y valida que el grid responda (filas o "No se encontraron datos") sin error del ERP.
 */
fixture `Prueba Reportes Seguridad PH - Test Hgi360`
    .page(testPhConfig.pagina)
    .afterEach(async t => {
        await limpiarCacheChromeTestCafe(t);
    });

test('Prueba Reportes Seguridad PH - Test Hgi360', async t => {
    await ingresarAplicacion(t, testPhConfig);
    await generarReportesNomina360(t, "Seguridad", ["Perfiles", "Permisos X Usuario", "Usuarios", "Usuarios X Perfil", "Permisos X Perfil"], [], "Sistema");
    await cerrarSesion360(t);
});
