import { test, expect } from '@playwright/test';
import { cerrarSesion360, escribir, existe, ingresarAplicacion } from '../../Funciones/HelpersHgi360PW.js';
import { abrirPuntoDeVenta360, elegirTransaccionPV, salirPuntoDeVenta360 } from '../../Funciones/HelpersPos360PW.js';
import { hgiPosConfig, testPosWebConfig, testHappgiPosConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * En el Punto de Venta el número de documento acepta el valor 2147483646 (dentro de Int32) sin el aviso
 * "supera el valor permitido" ni errores; después se sale del Punto de Venta.
 */
async function ejecutarPrueba360(page, config, filtroTx, transaccion) {
    const numero = page.locator('#txtPuntoDeVenta_DocumentoNew .dx-texteditor-input, input#txtPuntoDeVenta_DocumentoNew')
        .filter({ visible: true }).first();
    const aviso = page.locator('.swal2-popup, .erp-toast[data-type="error"]').filter({ visible: true });
    await ingresarAplicacion(page, config);
    await abrirPuntoDeVenta360(page);
    await elegirTransaccionPV(page, filtroTx, transaccion);
    await numero.click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');
    await escribir(numero, '2147483646');
    await page.keyboard.press('Enter');
    await page.waitForTimeout(3000);
    const texto = await existe(aviso, 3000) ? (await aviso.innerText()).replace(/\s+/g, ' ').trim() : '';
    const confirmar = page.locator('button.swal2-confirm').filter({ visible: true });
    if (await existe(confirmar, 3000)) {
        await confirmar.click();
    }
    expect(texto).not.toMatch(/supera el valor permitido|error|excepci[oó]n|Referencia a objeto/i);
    await salirPuntoDeVenta360(page);
    await cerrarSesion360(page);
}

test.describe('Prueba INC062 - Test Hgi360 Pos', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPosWebConfig.pagina);
    });

    test('Prueba INC062 VALOR INT32 - Test Hgi360 Pos', async ({ page }) => {
        await ejecutarPrueba360(page, testPosWebConfig, '0101', '0101 - PRUEBA FACTURA PV');
    });
});

// [02-nov-2026] Comentado: solo se corren las pruebas en ambientes de test (test.hgi360.com / test.happgi.com).
// test.describe('Prueba INC062 Hgi360 Pos', () => {
//     test.beforeEach(async ({ page }) => {
//         await page.goto(hgiPosConfig.pagina);
//     });
//     test('Prueba INC062 VALOR INT32 Hgi360', async ({ page }) => {
//         await ejecutarPrueba360(page, hgiPosConfig, '01PV', '01PV - PRUEBA FACTURA PV');
//     });
// });

test.describe.skip('Prueba INC062 testhappgi', () => {
    test('Prueba INC062 VALOR INT32 testhappgi', async ({ page }) => {
        await page.goto(testHappgiPosConfig.pagina);
        // Pendiente: migrar con HelpersHappgiPW cuando exista.
    });
});