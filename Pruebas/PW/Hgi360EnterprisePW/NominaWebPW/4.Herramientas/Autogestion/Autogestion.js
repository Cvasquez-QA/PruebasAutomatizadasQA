import { test, expect } from '@playwright/test';
import { cerrarSesion360, ingresarAplicacion } from '../../../../../../Funciones/HelpersHgi360PW.js';
import { validarPantallaNomina360, elegirEnLookupNomina360 } from '../../../../../../Funciones/HelpersPantallasNomina360PW.js';
import { testNominaConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Nómina > Herramientas > Autogestión > Parámetros e Invitación (no guarda ni envía invitaciones). Revisado en vivo el 14-dic-2026 (empresa 8902, AutNomina).
 * Prueba de humo: abre cada pantalla, valida sus controles principales y que no salga error. No ejecuta procesos ni genera archivos.
 */
const PANTALLAS = [
    {"modulo": "Herramientas", "opcion": "Parámetros", "tarjeta": "Autogestión", "titulo": "Configura lo que ven los empleados", "elementos": ["#frmParametrosAutogestion", "#swParametrosAutogestion_IntUltimoPago", "#swParametrosAutogestion_IntCertificadoLaboral"]},
    {"modulo": "Herramientas", "opcion": "Invitación", "titulo": "Invita a los empleados", "elementos": ["#txtInvitacionAutogestion_Regimen", "#GridInvitacionAutogestion_Empleados", "#btnInvitacionAutogestion_Actualizar"]}
];

test.describe('Prueba Autogestion Nomina - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testNominaConfig.pagina);
    });

    test('Prueba Autogestion Nomina - Test Hgi360', async ({ page }) => {
        await ingresarAplicacion(page, testNominaConfig);
        for (const pantalla of PANTALLAS) {
            await validarPantallaNomina360(page, pantalla);
        }
        await cerrarSesion360(page);
    });
});
