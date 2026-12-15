import { Selector } from 'testcafe';
import { cerrarSesion360, ingresarAplicacion, limpiarCacheChromeTestCafe } from '../../../../../../Funciones/HelpersHgi360Web.js';
import { validarPantallaNomina360, elegirEnLookupNomina360 } from '../../../../../../Funciones/HelpersPantallasNomina360Web.js';
import { testNomina8901Config } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Nómina > Reportes > Certificados > Carta Laboral y Certificado de Ingresos (no genera el ZIP). Revisado en vivo el 14-dic-2026 (empresa 8902, AutNomina).
 * Prueba de humo: abre cada pantalla, valida sus controles principales y que no salga error. No ejecuta procesos ni genera archivos.
 */
const PANTALLAS = [
    {"modulo": "Reportes", "opcion": "Carta Laboral", "titulo": "genere la carta laboral", "elementos": ["#gridNomCartaLaboral", "#BtnNomCartaLaboral_Generar"]},
    {"modulo": "Reportes", "opcion": "Certificado de Ingresos", "titulo": "genere el certificado de ingresos", "elementos": ["#gridNomCertificadoIngresos", "#BtnNomCertificadoIngresos_Generar"]}
];

fixture `Prueba Certificados Nomina - Test Hgi360 Standard`
    .page(testNomina8901Config.pagina)
    .afterEach(async t => {
        await limpiarCacheChromeTestCafe(t);
    });

test('Prueba Certificados Nomina - Test Hgi360 Standard', async t => {
    await ingresarAplicacion(t, testNomina8901Config);
    for (const pantalla of PANTALLAS) {
        await validarPantallaNomina360(t, pantalla);
    }
    await cerrarSesion360(t);
});
