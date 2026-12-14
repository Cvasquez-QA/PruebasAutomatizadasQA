import { Selector } from 'testcafe';
import { cerrarSesion360, ingresarAplicacion, limpiarCacheChromeTestCafe } from '../../../../../../Funciones/HelpersHgi360Web.js';
import { validarPantallaNomina360, elegirEnLookupNomina360 } from '../../../../../../Funciones/HelpersPantallasNomina360Web.js';
import { testNominaConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Nómina > Movimientos > Novedades > Tiempo Laborado (no pulsa Leer, Eliminar Marcaciones ni Generar Tiempos). Revisado en vivo el 14-dic-2026 (empresa 8902, AutNomina).
 * Prueba de humo: abre cada pantalla, valida sus controles principales y que no salga error. No ejecuta procesos ni genera archivos.
 */
const PANTALLAS = [
    {"modulo": "Movimientos", "opcion": "Tiempo Laborado", "elementos": ["#TxtNomTiempoLaborado_Empleados", "#TxtTiempoLaborado_CentroCostos", "#TxtNomTiempoLaborado_DispositivoBiometrico", "#btnNomTiempoLaborado_Leer", "#btnNomTiempoLaborado_GenerarTiempos"]}
];

fixture `Prueba Tiempo Laborado Nomina - Test Hgi360`
    .page(testNominaConfig.pagina)
    .afterEach(async t => {
        await limpiarCacheChromeTestCafe(t);
    });

test('Prueba Tiempo Laborado Nomina - Test Hgi360', async t => {
    await ingresarAplicacion(t, testNominaConfig);
    for (const pantalla of PANTALLAS) {
        await validarPantallaNomina360(t, pantalla);
    }
    await cerrarSesion360(t);
});
