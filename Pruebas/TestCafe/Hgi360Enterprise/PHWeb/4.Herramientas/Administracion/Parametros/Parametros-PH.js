import { Selector } from 'testcafe';
import { cerrarSesion360, ingresarAplicacion, limpiarCacheChromeTestCafe } from '../../../../../../../Funciones/HelpersHgi360Web.js';
import { validarPantallaNomina360 } from '../../../../../../../Funciones/HelpersPantallasNomina360Web.js';
import { testPhConfig } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * PH > Herramientas > Administración > Parámetros, pestaña PH. Revisado en vivo el 14-dic-2026 (empresa 8902, AutPH).
 * Prueba de humo: abre Parámetros, entra a la pestaña PH y valida sus campos (propietario/tercero aux, tiempo asamblea, documentos, incentivos, decimales de votos). No edita ni guarda.
 * Usa validarPantallaNomina360 (HelpersPantallasNomina360Web.js): abre cualquier módulo > opción del menú de tarjetas.
 */
const PANTALLAS = [
    {
        "modulo": "Herramientas",
        "opcion": "Parámetros",
        "tarjeta": "Administracion",
        "elementos": [
            "#tabs_parametros_PH",
            "#BtnEditar_btn"
        ]
    }
];

PANTALLAS[0].despues = async t => {
    await t.click(Selector('#tabs_parametros_PH').filterVisible().nth(0));
    for (const campo of ["#txtParametrosGenerales_Gen_IntPhTerceroAux", "#TxtParametrosGenerales_General_IntPhTiempoAsamblea", "#txtParametrosGenerales_Gen_IntDocVal1", "#txtParametrosGenerales_Gen_IntIncentivoModo", "#TxtParametrosGenerales_General_IntDecimalesVotos"]) {
        await t.expect(Selector(campo).filterVisible().with({ timeout: 15000 }).exists).ok(`Parámetros PH: no apareció ${campo}`);
    }
};

fixture `Prueba Parametros pestaña PH - Test Hgi360`
    .page(testPhConfig.pagina)
    .afterEach(async t => {
        await limpiarCacheChromeTestCafe(t);
    });

test('Prueba Parametros pestaña PH - Test Hgi360', async t => {
    await ingresarAplicacion(t, testPhConfig);
    for (const pantalla of PANTALLAS) {
        await validarPantallaNomina360(t, pantalla);
    }
    await cerrarSesion360(t);
});
