import { Selector } from 'testcafe';
import { cerrarSesion360, ingresarAplicacion, limpiarCacheChromeTestCafe } from '../../../../../../Funciones/HelpersHgi360Web.js';
import { validarPantallaNomina360, elegirEnLookupNomina360 } from '../../../../../../Funciones/HelpersPantallasNomina360Web.js';
import { testNomina8901Config } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Nómina > Movimientos > Novedades > Saldos (elige el empleado 1000099598). Revisado en vivo el 14-dic-2026 (empresa 8902, AutNomina).
 * Prueba de humo: abre cada pantalla, valida sus controles principales y que no salga error. No ejecuta procesos ni genera archivos.
 */
const PANTALLAS = [
    {"modulo": "Movimientos", "opcion": "Saldos", "titulo": "Consulta y ajuste de saldos", "elementos": ["#lkpEmpleadoNomMSaldos", "#gridNomMSaldos"], despues: async t => {
        // Empleado con préstamos de prueba (el mismo de Movimientos > Prestamos)
        await elegirEnLookupNomina360(t, '#lkpEmpleadoNomMSaldos', '1000099598', '1000099598');
        await t.expect(Selector('#gridNomMSaldos').filterVisible().innerText).notContains('Seleccione un empleado', 'No cargó el saldo del empleado', { timeout: 15000 });
    }}
];

fixture `Prueba Saldos Nomina - Test Hgi360 Standard`
    .page(testNomina8901Config.pagina)
    .afterEach(async t => {
        await limpiarCacheChromeTestCafe(t);
    });

test('Prueba Saldos Nomina - Test Hgi360 Standard', async t => {
    await ingresarAplicacion(t, testNomina8901Config);
    for (const pantalla of PANTALLAS) {
        await validarPantallaNomina360(t, pantalla);
    }
    await cerrarSesion360(t);
});
