import { test, expect } from '@playwright/test';
import { abrirUtilitarios360, cerrarPestana360, cerrarSesion360, elegirEnLookup360, ingresarAplicacion } from '../../../../../Funciones/HelpersHgi360PW.js';
import { sinErrorContable360 } from '../../../../../Funciones/HelpersMaestrosContable360PW.js';
import { testContableConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Contable > Utilitarios > Conciliación Bancaria (Extractos y Conciliación). Grabado en vivo el 13-dic-2026 (empresa 8902).
 * Extractos: valida Banco, Origen, Decimales, zona de archivo e Importar (no se importa archivo).
 * Conciliación: banco 02 - BANCOLOMBIA, orden Fecha, sin Recalcula, Generar y valida que la grilla traiga filas.
 */
const BANCO = '02 - BANCOLOMBIA';

async function probar(page) {
    // Extractos
    await abrirUtilitarios360(page, 'Extractos');
    for (const id of ['#txtExtracto_StrBanco', '#txtExtracto_Origen', '#txtExtracto_Decimales', '#BtnExtracto_Archivo', '#BtnExtracto_Importar']) {
        await expect(page.locator(id).filter({ visible: true }).first(), `No se ve ${id} en Extractos`).toBeVisible({ timeout: 20000 });
    }
    await cerrarPestana360(page);

    // Conciliación
    await abrirUtilitarios360(page, 'Conciliación');
    await expect(page.locator('#PnlGestionConciliacion'), 'No cargó Conciliación').toBeVisible({ timeout: 20000 });
    await elegirEnLookup360(page, '#txtConciliacion_StrBanco', BANCO);
    await elegirEnLookup360(page, '#txtConciliacion_Orden', 'Fecha');
    const recalcula = page.locator('#txtConciliacion_Recalcula');
    if ((await recalcula.locator('input').inputValue()) === 'true') await recalcula.click();
    await page.locator('#BtnConciliacion_Generar').click();
    await expect(page.locator('#gridConciliacion tr.dx-data-row').first(), 'La conciliación no trajo filas').toBeVisible({ timeout: 30000 });
    await sinErrorContable360(page, 'Conciliación');
    await cerrarPestana360(page);
}

test.describe('Prueba CONCILIACION BANCARIA - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testContableConfig.pagina);
    });

    test('Prueba CONCILIACION BANCARIA Test Hgi360 contable - Test Hgi360', async ({ page }) => {
        await ingresarAplicacion(page, testContableConfig);
        await probar(page);
        await cerrarSesion360(page);
    });
});
