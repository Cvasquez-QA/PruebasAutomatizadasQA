import { cerrarPestana360, cerrarSesion360, ingresarAplicacion } from './HelpersHgi360PW.js';
import { prepararNavegador360, limpiarCache360 } from './HelpersMaestros360PW.js';
import { abrirParametros360, cerrarEdicionParametros360, cerrarPopupParametros } from './HelpersParametros360PW.js';
import { testAdminConfig } from '../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Versión Playwright de FlujoParametros360.js. Mismos nombres; reciben `page` en lugar de `t`.
 *
 * Arranque común de las pruebas de Herramientas > Parámetros.
 * Solo corren en test.hgi360.com (testAdminConfig, empresa 8902): estas pruebas guardan parámetros de la empresa
 * y no deben correr contra hgi360.com (hgiAdminConfig), que es producción.
 */
export const CONFIG_PARAMETROS = testAdminConfig;

/**
 * Acepta `page` o el objeto de fixtures de Playwright ({ page }), para poder usarse tanto
 * `test.beforeEach(async ({ page }) => antesDeCadaParametros(page))` como `test.beforeEach(antesDeCadaParametros)`.
 */
const paginaDe = arg => (arg && typeof arg.goto === 'function' ? arg : arg.page);

/** beforeEach / afterEach del describe (el describe se declara en cada archivo de prueba). */
export const antesDeCadaParametros = async page => {
    await prepararNavegador360(paginaDe(page), CONFIG_PARAMETROS.pagina);
};
export const despuesDeCadaParametros = async page => {
    await limpiarCache360(paginaDe(page));
};

/**
 * Ingresa, abre Parámetros, ejecuta el cuerpo y siempre sale de edición, cierra la pestaña y la sesión.
 * config (opcional): empresa/usuario a usar; por defecto CONFIG_PARAMETROS (p. ej. Hgi360Standard pasa testAdmin8901Config).
 * `cuerpo` sigue siendo `async () => {...}` (usa el `page` del test por cierre léxico).
 */
export async function conParametros360(page, cuerpo, config = CONFIG_PARAMETROS) {
    await ingresarAplicacion(page, config);
    await abrirParametros360(page);
    let fallo = null;
    try {
        await cuerpo();
    } catch (e) {
        fallo = e;
    }
    // Si la prueba ya falló, un error al cerrar no debe tapar el error original
    const cierre = [
        () => cerrarPopupParametros(page),
        () => cerrarEdicionParametros360(page),
        () => cerrarPestana360(page),
        () => cerrarSesion360(page)
    ];
    for (const paso of cierre) {
        try {
            await paso();
        } catch (e) {
            if (!fallo) throw e;
        }
    }
    if (fallo) throw fallo;
}
