import { test, expect } from '@playwright/test';
import { testPosWebConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';
import { cerrarSesion360, ingresarAplicacion, existe } from '../../Funciones/HelpersHgi360PW.js';
import {
    abrirPagoPV,
    abrirPuntoDeVenta360,
    agregarProductoPV,
    cancelarPagoPV,
    elegirTransaccionPV,
    eliminarTemporalPV,
    limpiarTemporalPV,
    salirPuntoDeVenta360
} from '../../Funciones/HelpersPos360PW.js';

/**
 * INC32 - En el pago del Punto de Venta, el buscador de formas de pago carga la lista (incluida "Transferencia")
 * sin quedarse esperando (test.hgi360.com, POS). No paga: cancela el pago y elimina el temporal.
 */

const popupFormasPago = page => page.locator('#PuntoDeVenta_modal_F4_FormaPago');

test.describe('Prueba Tiempo espera Forma Pago PV testerp', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPosWebConfig.pagina);
    });

    test('Prueba Tiempo espera Forma Pago PV testerp', async ({ page }) => {
        await ingresarAplicacion(page, testPosWebConfig);
        await abrirPuntoDeVenta360(page);
        await elegirTransaccionPV(page);
        await limpiarTemporalPV(page);

        try {
            await agregarProductoPV(page, '010203', '1');
            await abrirPagoPV(page);
            await page.locator('#txtPuntoDeVentaPagoPos_Detalle_FPago_cursor_1_tarjeta').click();
            const filaTransferencia = popupFormasPago(page).locator('tr.dx-data-row').filter({ visible: true }).filter({ hasText: 'Transferencia' });
            await expect(filaTransferencia, 'No se visualiza la forma de pago "Transferencia" en el buscador de formas de pago').toBeAttached({ timeout: 10000 });
            await page.keyboard.press('Escape');
            await page.waitForTimeout(800);
        } finally {
            const cerrarPopup = popupFormasPago(page).locator('.erp-popup-header-close, [aria-label="Close"], .dx-closebutton').filter({ visible: true });
            if (await existe(cerrarPopup, 2000)) {
                await cerrarPopup.nth(0).click();
            }
            if (await existe(page.locator('#PuntoDeVenta_ModalPagoDocumento').filter({ visible: true }), 2000)) {
                await cancelarPagoPV(page).catch(() => undefined);
            }
            await eliminarTemporalPV(page).catch(() => undefined);
        }

        await salirPuntoDeVenta360(page);
        await cerrarSesion360(page);
    });
});