import {
    cerrarSesion360,
    ingresarAplicacion,
    limpiarCacheChromeTestCafe
} from '../../../../../Funciones/HelpersHgi360Web.js';
import { ejecutarProceso360 } from '../../../../../Funciones/HelpersProcesos360.js';
import { testPhConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

// PH > Procesos solo tiene Generales > Cartera (menú revisado en vivo el 14-dic-2026, AutPH): se quitaron Pedidos,
// Inventario e Inventario con saldo inicial. Cartera se ejecuta con #ProcesosCarteraContainer_BtnEjecutar
// (ver Funciones/HelpersProcesos360.js).
const PROCESOS = ['Cartera'];

async function ejecutarPrueba(t, config, ingresar) {
    await ingresar(t, config);
    for (const proceso of PROCESOS) {
        await ejecutarProceso360(t, proceso);
    }
    await cerrarSesion360(t);
}

fixture `Prueba Procesos - Test Hgi360`
    .page(testPhConfig.pagina)
    .afterEach(async t => {
        await limpiarCacheChromeTestCafe(t);
    });

test('Prueba ejecucion todos los procesos Test Hgi360 - Test Hgi360', async t => {
    await ejecutarPrueba(t, testPhConfig, ingresarAplicacion);
});
