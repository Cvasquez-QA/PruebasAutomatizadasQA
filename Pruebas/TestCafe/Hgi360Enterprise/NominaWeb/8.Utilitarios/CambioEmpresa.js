import { Selector } from 'testcafe';
import { cerrarSesion360, ingresarAplicacion, limpiarCacheChromeTestCafe } from '../../../../../Funciones/HelpersHgi360Web.js';
import { validarPantallaNomina360, elegirEnLookupNomina360 } from '../../../../../Funciones/HelpersPantallasNomina360Web.js';
import { testNominaConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Nómina > Utilitarios > Utilitarios > Cambio Empresa (no pulsa Generar). Revisado en vivo el 14-dic-2026 (empresa 8902, AutNomina).
 * Prueba de humo: abre cada pantalla, valida sus controles principales y que no salga error. No ejecuta procesos ni genera archivos.
 */
const PANTALLAS = [
    {"modulo": "Utilitarios", "opcion": "Cambio Empresa", "titulo": "Asigne una empresa a los empleados", "elementos": ["#txt_lista_CambioEmpresa_Sucursal", "#txt_lista_CambioEmpresa_Empresa", "#cambioEmpresa_BtnGenerar"]}
];

fixture `Prueba Cambio Empresa Nomina - Test Hgi360`
    .page(testNominaConfig.pagina)
    .afterEach(async t => {
        await limpiarCacheChromeTestCafe(t);
    });

test('Prueba Cambio Empresa Nomina - Test Hgi360', async t => {
    await ingresarAplicacion(t, testNominaConfig);
    for (const pantalla of PANTALLAS) {
        await validarPantallaNomina360(t, pantalla);
    }
    await cerrarSesion360(t);
});
