import { cerrarPestana360, cerrarSesion360, ingresarAplicacion } from './HelpersHgi360PW.js';
import { prepararNavegador360, limpiarCache360 } from './HelpersMaestros360PW.js';
import { abrirParametros360, cerrarEdicionParametros360, cerrarPopupParametros } from './HelpersParametros360PW.js';
import { testPosWebConfig } from '../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Versión Playwright de FlujoParametrosPos360.js. Mismos nombres; reciben `page` en lugar de `t`.
 *
 * Igual que FlujoParametros360.js, pero entra con el usuario de Pos (testPosWebConfig: AutPos, empresa 8902).
 * Lo usan las pruebas de PosHgi360Web/4.Herramientas/Administracion/Parametros (copias de las de
 * AdministrativoHgi360Web, 02-nov-2026).
 * Ojo: los parámetros son de la empresa, no del usuario. Las pruebas de Admin y de Pos cambian y restauran los
 * mismos parámetros de la 8902: no se deben correr las dos carpetas al mismo tiempo.
 * Solo test.hgi360.com: estas pruebas guardan parámetros y no deben correr contra producción.
 */
export const CONFIG_PARAMETROS = testPosWebConfig;

/** Acepta `page` o el objeto de fixtures de Playwright ({ page }). */
const paginaDe = arg => (arg && typeof arg.goto === 'function' ? arg : arg.page);

export const antesDeCadaParametros = async page => {
    await prepararNavegador360(paginaDe(page), CONFIG_PARAMETROS.pagina);
};
export const despuesDeCadaParametros = async page => {
    await limpiarCache360(paginaDe(page));
};

/** Ingresa, abre Parámetros, ejecuta el cuerpo y siempre sale de edición, cierra la pestaña y la sesión. */
export async function conParametros360(page, cuerpo) {
    await ingresarAplicacion(page, CONFIG_PARAMETROS);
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
