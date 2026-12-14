import { Selector } from 'testcafe';
import { cerrarSesion360, ingresarAplicacion, limpiarCacheChromeTestCafe } from '../../../../../../Funciones/HelpersHgi360Web.js';
import { validarPantallaNomina360, elegirEnLookupNomina360 } from '../../../../../../Funciones/HelpersPantallasNomina360Web.js';
import { testNominaConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Nómina > Herramientas > Interfaz > Novedades (no importa archivo). Revisado en vivo el 14-dic-2026 (empresa 8902, AutNomina).
 * Prueba de humo: abre cada pantalla, valida sus controles principales y que no salga error. No ejecuta procesos ni genera archivos.
 */
const PANTALLAS = [
    {"modulo": "Herramientas", "opcion": "Novedades", "tarjeta": "Interfaz", "titulo": "Carga un archivo CSV con las novedades", "elementos": ["#SwitchTipoNomHNovedades", "#DropZoneNomHNovedades", "#BtnImportarNomHNovedades"]}
];

fixture `Prueba Interfaz Novedades Nomina - Test Hgi360`
    .page(testNominaConfig.pagina)
    .afterEach(async t => {
        await limpiarCacheChromeTestCafe(t);
    });

test('Prueba Interfaz Novedades Nomina - Test Hgi360', async t => {
    await ingresarAplicacion(t, testNominaConfig);
    for (const pantalla of PANTALLAS) {
        await validarPantallaNomina360(t, pantalla);
    }
    await cerrarSesion360(t);
});
