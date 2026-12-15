import { cerrarSesion360, ingresarAplicacion, limpiarCacheChromeTestCafe } from '../../../../../Funciones/HelpersHgi360Web.js';
import { generarReportesNomina360 } from '../../../../../Funciones/HelpersPantallasNomina360Web.js';
import { testNomina8901Config } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Nómina > Reportes > Sistema > Seguridad. Revisado en vivo el 14-dic-2026 (empresa 8902, AutNomina).
 * Genera cada plantilla y valida que el grid responda sin error; las de CON_DATOS deben traer filas.
 */
const PLANTILLAS = ["Perfiles", "Usuarios", "Usuarios X Perfil", "Permisos X Perfil"];
const CON_DATOS = ["Usuarios"];

fixture `Prueba Reportes Seguridad Nomina - Test Hgi360 Standard`
    .page(testNomina8901Config.pagina)
    .afterEach(async t => {
        await limpiarCacheChromeTestCafe(t);
    });

test('Prueba Reportes Nomina - Seguridad - Test Hgi360 Standard', async t => {
    await ingresarAplicacion(t, testNomina8901Config);
    await generarReportesNomina360(t, 'Seguridad', PLANTILLAS, CON_DATOS);
    await cerrarSesion360(t);
});
