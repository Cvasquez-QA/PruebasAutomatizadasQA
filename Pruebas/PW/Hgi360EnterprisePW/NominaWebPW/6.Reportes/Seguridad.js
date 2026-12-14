import { test } from '@playwright/test';
import { cerrarSesion360, ingresarAplicacion } from '../../../../../Funciones/HelpersHgi360PW.js';
import { generarReportesNomina360 } from '../../../../../Funciones/HelpersPantallasNomina360PW.js';
import { testNominaConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Nómina > Reportes > Sistema > Seguridad. Revisado en vivo el 14-dic-2026 (empresa 8902, AutNomina).
 * Genera cada plantilla y valida que el grid responda sin error; las de CON_DATOS deben traer filas.
 */
const PLANTILLAS = ["Perfiles", "Usuarios", "Usuarios X Perfil", "Permisos X Perfil"];
const CON_DATOS = ["Usuarios"];

test.describe('Prueba Reportes Seguridad Nomina - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testNominaConfig.pagina);
    });

    test('Prueba Reportes Nomina - Seguridad - Test Hgi360', async ({ page }) => {
        await ingresarAplicacion(page, testNominaConfig);
        await generarReportesNomina360(page, 'Seguridad', PLANTILLAS, CON_DATOS);
        await cerrarSesion360(page);
    });
});
