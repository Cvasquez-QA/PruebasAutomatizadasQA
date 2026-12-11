import { test, expect } from '@playwright/test';
import {
    abrirMovimientos360,
    cerrarPestana360,
    cerrarSesion360,
    elegirEnLookup360,
    escribir,
    existe,
    ingresarAplicacion,
    textoExacto
} from '../../Funciones/HelpersHgi360PW.js';
import { testAdminConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * INC061 - Recibo de caja (Movimientos > Pagos): al confirmar varias veces seguidas (Enter) el valor de la línea
 * de banco, el ERP debe avisar "El proceso anterior, aun no ha terminado" en lugar de duplicar el detalle.
 * El recibo se elimina al final.
 */

const confirmar = page => page.locator('button.swal2-confirm').filter({ visible: true });

async function elegirEnF4(page, campo, codigo) {
    await page.locator(`${campo} .dx-icon-search`).filter({ visible: true }).first().click({ timeout: 10000 });
    const celda = page.locator('[id^="modal_F4_"], [id^="gridF4"]').filter({ visible: true })
        .locator('tr.dx-data-row td').filter({ hasText: textoExacto(codigo) });
    await expect(celda.first(), `El buscador de ${campo} no muestra ${codigo}`).toBeAttached({ timeout: 10000 });
    await celda.first().dblclick();
    await page.waitForTimeout(1000);
    if (await celda.filter({ visible: true }).count()) {
        await celda.first().click();
        await page.keyboard.press('Enter');
        await page.waitForTimeout(1000);
    }
}

test.describe('Prueba Pagos Admin - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('Prueba Detalle Pago duplicado - Recibo de Caja - Test Hgi360', async ({ page }) => {
        await ingresarAplicacion(page, testAdminConfig);
        await abrirMovimientos360(page, 'Pagos');
        await page.locator('[id^="BtnNuevoDocumentosPago"], [data-testid="ListagridDocumentosPago"] .dx-icon-add, #ListagridDocumentosPago .dx-icon-add')
            .filter({ visible: true }).first().click({ timeout: 20000 });
        await page.waitForTimeout(2000);
        await elegirEnLookup360(page, '#TxtDocumentosPago_Transaccion', 'RECIBO DE CAJA', 'RECIBO');
        await elegirEnLookup360(page, '#TxtDocumentosPago_Tercero', '811021438', '811021438');
        await page.locator('#BtnGrabarDocumentosPago_btn, #BtnGrabarDocumentosPago').filter({ visible: true }).first().click();
        await page.waitForTimeout(3000);

        try {
            await elegirEnF4(page, '#txtDocPago_Banco_FormaPago_1', '1');
            await elegirEnF4(page, '#txtDocPago_Banco_Banco_1', '07');
            await escribir(page.locator('#txtdocumento_DocRef_pago_DocRef_cursor_1'), '123123123');
            await elegirEnF4(page, '#txtDocPago_Banco_Naturaleza_1', '1');
            await escribir(page.locator('#txtdocumento_banco_pago_Valor_cursor_1'), '999');
            await page.keyboard.press('Enter');
            await page.keyboard.press('Enter');
            await page.keyboard.press('Enter');
            await page.waitForTimeout(4000);
            const lineas = page.locator('tr.dx-data-row').filter({ visible: true }).filter({ hasText: '123123123' });
            await expect(lineas, 'El detalle del movimiento bancario quedó duplicado').toHaveCount(1);
        } finally {
            if (await existe(confirmar(page), 3000)) {
                await confirmar(page).click();
            }
            await page.locator('#BtnAnularDocumentosPago_btn, #BtnAnularDocumentosPago').filter({ visible: true }).first().click();
            await confirmar(page).click({ timeout: 10000 });
            await page.waitForTimeout(2000);
        }
        await cerrarPestana360(page);
        await cerrarSesion360(page);
    });
});