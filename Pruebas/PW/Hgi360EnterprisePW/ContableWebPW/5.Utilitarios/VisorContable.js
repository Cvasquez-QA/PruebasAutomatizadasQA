import { test, expect } from '@playwright/test';
import { abrirUtilitarios360, cerrarPestana360, cerrarSesion360, elegirEnLookup360, ingresarAplicacion } from '../../../../../Funciones/HelpersHgi360PW.js';
import { sinErrorContable360 } from '../../../../../Funciones/HelpersMaestrosContable360PW.js';
import { testContableConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Contable > Utilitarios > Generales > Visor Contable. Grabado en vivo el 13-dic-2026 (empresa 8902).
 * Elige la plantilla Documentos (filtro por defecto Ventas = 1), Generar y valida que el pivote muestre Gran total.
 */
async function probar(page) {
    await abrirUtilitarios360(page, 'Visor Contable');
    await expect(page.locator('#PnlVisorContable'), 'No cargó Visor Contable').toBeVisible({ timeout: 20000 });
    await elegirEnLookup360(page, '#PnlVisorContable', 'Documentos');
    const generar = page.locator('#Reportes_BtnGenerar').filter({ visible: true });
    await expect(generar, 'No apareció Generar').toBeEnabled({ timeout: 20000 });
    await generar.click();
    await expect(page.locator('#dataPivotVisorGerencial'), 'El visor no generó datos').toContainText('Gran total', { timeout: 60000 });
    await expect(page.locator('#dataPivotVisorGerencial td').filter({ hasText: /\d/ }).first()).toBeVisible({ timeout: 60000 });
    await sinErrorContable360(page, 'Visor Contable');
    await cerrarPestana360(page);
}

test.describe('Prueba VISOR CONTABLE - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testContableConfig.pagina);
    });

    test('Prueba VISOR CONTABLE Test Hgi360 contable - Test Hgi360', async ({ page }) => {
        await ingresarAplicacion(page, testContableConfig);
        await probar(page);
        await cerrarSesion360(page);
    });
});
