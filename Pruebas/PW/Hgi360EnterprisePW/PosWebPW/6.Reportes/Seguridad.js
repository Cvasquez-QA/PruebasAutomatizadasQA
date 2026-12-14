import { test } from '@playwright/test';
import { cerrarSesion360, ingresarAplicacion } from '../../../../../Funciones/HelpersHgi360PW.js';
import { generarReportesNomina360 } from '../../../../../Funciones/HelpersPantallasNomina360PW.js';
import { testPosWebConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * POS > Reportes > Sistema > Seguridad. Plantillas revisadas en vivo el 14-dic-2026 (empresa 8902, AutPos).
 * Genera cada plantilla y valida que el grid responda (filas o "No se encontraron datos") sin error del ERP.
 */
test.describe('Prueba Reportes Seguridad Pos - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPosWebConfig.pagina);
    });

    test('Prueba Reportes Seguridad Pos - Test Hgi360', async ({ page }) => {
        await ingresarAplicacion(page, testPosWebConfig);
        await generarReportesNomina360(page, "Seguridad", ["Perfiles", "Usuarios", "Usuarios X Perfil", "Permisos X Perfil"], [], null);
        await cerrarSesion360(page);
    });
});
