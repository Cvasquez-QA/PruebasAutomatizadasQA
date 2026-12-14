import { test, expect } from '@playwright/test';
import { cerrarSesion360, ingresarAplicacion } from '../../../../../Funciones/HelpersHgi360PW.js';
import { validarPantallaNomina360, elegirEnLookupNomina360 } from '../../../../../Funciones/HelpersPantallasNomina360PW.js';
import { testNominaConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Nómina > Utilitarios > Visor > Visor (plantilla Liquidacion). Revisado en vivo el 14-dic-2026 (empresa 8902, AutNomina).
 * Prueba de humo: abre cada pantalla, valida sus controles principales y que no salga error. No ejecuta procesos ni genera archivos.
 */
const PANTALLAS = [
    {"modulo": "Utilitarios", "opcion": "Visor", "elementos": ["#PnlVisorContable", "#Reportes_BtnGenerar"], despues: async page => {
        // Plantilla Liquidacion: en 8902 / periodo 22 de 2026 puede responder "No se encontraron datos"
        await elegirEnLookupNomina360(page, '#PnlVisorContable', 'Liquidacion');
        await page.locator('#Reportes_BtnGenerar').filter({ visible: true }).first().click();
        await expect(page.locator('#dataPivotVisorGerencial').filter({ visible: true }).first()).toContainText(/Gran total/i, { timeout: 60000 });
    }}
];

test.describe('Prueba Visor Nomina - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testNominaConfig.pagina);
    });

    test('Prueba Visor Nomina - Test Hgi360', async ({ page }) => {
        await ingresarAplicacion(page, testNominaConfig);
        for (const pantalla of PANTALLAS) {
            await validarPantallaNomina360(page, pantalla);
        }
        await cerrarSesion360(page);
    });
});
