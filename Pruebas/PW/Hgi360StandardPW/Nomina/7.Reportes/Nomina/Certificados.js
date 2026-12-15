import { test, expect } from '@playwright/test';
import { cerrarSesion360, ingresarAplicacion } from '../../../../../../Funciones/HelpersHgi360PW.js';
import { validarPantallaNomina360, elegirEnLookupNomina360 } from '../../../../../../Funciones/HelpersPantallasNomina360PW.js';
import { testNomina8901Config } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Nómina > Reportes > Certificados > Carta Laboral y Certificado de Ingresos (no genera el ZIP). Revisado en vivo el 14-dic-2026 (empresa 8902, AutNomina).
 * Prueba de humo: abre cada pantalla, valida sus controles principales y que no salga error. No ejecuta procesos ni genera archivos.
 */
const PANTALLAS = [
    {"modulo": "Reportes", "opcion": "Carta Laboral", "titulo": "genere la carta laboral", "elementos": ["#gridNomCartaLaboral", "#BtnNomCartaLaboral_Generar"]},
    {"modulo": "Reportes", "opcion": "Certificado de Ingresos", "titulo": "genere el certificado de ingresos", "elementos": ["#gridNomCertificadoIngresos", "#BtnNomCertificadoIngresos_Generar"]}
];

test.describe('Prueba Certificados Nomina - Test Hgi360 Standard', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testNomina8901Config.pagina);
    });

    test('Prueba Certificados Nomina - Test Hgi360 Standard', async ({ page }) => {
        await ingresarAplicacion(page, testNomina8901Config);
        for (const pantalla of PANTALLAS) {
            await validarPantallaNomina360(page, pantalla);
        }
        await cerrarSesion360(page);
    });
});
