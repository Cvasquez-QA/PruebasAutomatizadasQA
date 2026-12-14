import { test, expect } from '@playwright/test';
import { cerrarPestana360, cerrarSesion360, ingresarAplicacion } from '../../../../../Funciones/HelpersHgi360PW.js';
import { abrirOpcionContable360 } from '../../../../../Funciones/HelpersMaestrosContable360PW.js';
import { testContableConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Contable > Recepción DIAN > Modelos Recepción. Grabado en vivo el 13-dic-2026 (empresa 8902).
 * Valida la lista de modelos y que Nuevo abra el formulario con código consecutivo y la grilla del asiento;
 * se cierra sin guardar porque la empresa de pruebas responde "No se encontró parametrización" al guardar.
 */
async function probar(page) {
    await abrirOpcionContable360(page, 'Recepción DIAN', 'Modelos Recepción');
    const filas = page.locator('#gridModelosRecepcion tr.dx-data-row').filter({ visible: true });
    await expect(filas.first(), 'Modelos Recepción no trajo modelos').toBeVisible({ timeout: 20000 });

    await page.locator('#PnlGridModelosRecepcion [aria-label="Nuevo"]').filter({ visible: true }).click();
    await expect(page.locator('#PnlGestionModelosRecepcion'), 'No abrió el formulario del modelo').toBeVisible({ timeout: 10000 });
    await expect(page.locator('#txtMR_Codigo input.dx-texteditor-input'), 'El modelo nuevo no trae código').not.toHaveValue('');
    await expect(page.locator('#gridMR_AsientoContable'), 'No se ve la grilla del asiento contable').toBeVisible();
    await page.locator('#BtnCerrarModeloRecepcion_btn').click();
    await expect(filas.first(), 'No volvió a la lista de modelos').toBeVisible({ timeout: 10000 });
    await cerrarPestana360(page);
}

test.describe('Prueba MODELOS RECEPCION - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testContableConfig.pagina);
    });

    test('Prueba MODELOS RECEPCION Test Hgi360 contable - Test Hgi360', async ({ page }) => {
        await ingresarAplicacion(page, testContableConfig);
        await probar(page);
        await cerrarSesion360(page);
    });
});
