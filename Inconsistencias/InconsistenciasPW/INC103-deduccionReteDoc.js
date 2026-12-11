import { test, expect } from '@playwright/test';
import { cerrarPestana360, cerrarSesion360, ingresarAplicacion } from '../../Funciones/HelpersHgi360PW.js';
import {
    agregarLineaDocumento,
    eliminarDocumentoActual360,
    elegirTerceroDocumento,
    guardarDocumento360,
    leerTotalesDocumento,
    nuevoDocumento360
} from '../../Funciones/HelpersDocumentos360PW.js';
import { testHappgiAdminConfig, testAdminConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * INC103 - Documento 01QA con tercero 811021438 y producto 01 por 252.000: la diferencia entre el neto y el total
 * debe ser igual a la Ret Ica. El documento se elimina.
 */

const redondear2 = valor => Math.round(valor * 100) / 100;

async function ejecutarPrueba360(page, config) {
    await ingresarAplicacion(page, config);
    await nuevoDocumento360(page, '01QA', /^\s*01QA -/i);
    await elegirTerceroDocumento(page, '811021438');
    await guardarDocumento360(page);
    let totales;
    try {
        await agregarLineaDocumento(page, '01', { cantidad: 1, valor: 252000 });
        await page.locator('#BtnGuardarDocumento_btn').filter({ visible: true }).click();
        await page.waitForTimeout(3000);
        await expect(page.locator('#txtDocumento_RetIca'), 'No se encontró el campo Ret Ica en los totales del documento').toBeAttached();
        totales = await leerTotalesDocumento(page);
    } finally {
        await eliminarDocumentoActual360(page);
        await cerrarPestana360(page);
    }
    const diferencia = redondear2(Math.abs(totales.neto - totales.total));
    expect(diferencia, `|Neto (${totales.neto}) - Total (${totales.total})| = ${diferencia}, pero Ret Ica es ${totales.retica}`)
        .toBe(redondear2(totales.retica));
    await cerrarSesion360(page);
}

test.describe.skip('INC103 Deduccion Rete Doc - Test Happgi', () => {
    // Happgi aún no tiene helper Playwright: el bloque original queda omitido.
    test('INC103 Deduccion Rete Doc - Test Happgi', async ({ page }) => {
        await page.goto(testHappgiAdminConfig.pagina);
    });
});

test.describe('INC103 Deduccion Rete Doc - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('INC103 Deduccion Rete Doc - Test Hgi360', async ({ page }) => {
        await ejecutarPrueba360(page, testAdminConfig);
    });
});