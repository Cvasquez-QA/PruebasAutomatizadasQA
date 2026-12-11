import { test, expect } from '@playwright/test';
import { cerrarSesion360, existe, ingresarAplicacion } from '../../Funciones/HelpersHgi360PW.js';
import {
    abrirPuntoDeVenta360,
    agregarProductoPV,
    cancelarPagoPV,
    elegirTransaccionPV,
    eliminarTemporalPV,
    leerPagoPV,
    leerTotalPV,
    limpiarTemporalPV,
    salirPuntoDeVenta360
} from '../../Funciones/HelpersPos360PW.js';
import { testPosWebConfig, testHappgiPosConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Al pulsar Pago justo después de grabar la línea, el pago no debe abrirse con un total desactualizado:
 * sale "Totalizando documento, espere un momento…" o el modal de pago muestra el total del documento.
 */
async function ejecutarPrueba360(page, config) {
    const modalPago = page.locator('#PuntoDeVenta_ModalPagoDocumento').filter({ visible: true });
    const totalizando = page.locator('.swal2-popup').filter({ visible: true }).filter({ hasText: /Totalizando documento/i });
    await ingresarAplicacion(page, config);
    await abrirPuntoDeVenta360(page);
    await elegirTransaccionPV(page);
    await limpiarTemporalPV(page);
    try {
        await agregarProductoPV(page, '01', '1');
        const total = await leerTotalPV(page);
        await page.locator('#PuntoDeVenta_BtnPago').filter({ visible: true }).click();
        await expect(
            page.locator('#PuntoDeVenta_ModalPagoDocumento, .swal2-popup').filter({ visible: true }).first(),
            'Pago no respondió'
        ).toBeAttached({ timeout: 15000 });
        if (await existe(totalizando, 3000)) {
            await page.locator('button.swal2-confirm').filter({ visible: true }).click();
        } else {
            const { total: totalPago } = await leerPagoPV(page);
            expect(totalPago, `El pago abrió con un total (${totalPago}) distinto al del documento (${total})`).toBe(total);
            await cancelarPagoPV(page);
        }
    } finally {
        if (await modalPago.count()) {
            await cancelarPagoPV(page);
        }
        await eliminarTemporalPV(page);
        await salirPuntoDeVenta360(page);
    }
    await cerrarSesion360(page);
}

test.describe('Prueba INC077 POS - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPosWebConfig.pagina);
    });

    test('Prueba INC077 POS - Test Hgi360', async ({ page }) => {
        await ejecutarPrueba360(page, testPosWebConfig);
    });
});

test.describe.skip('Prueba INC077 happgi POS', () => {
    test('Prueba INC077 PV HAPPGI', async ({ page }) => {
        await page.goto(testHappgiPosConfig.pagina);
        // Pendiente: migrar con HelpersHappgiPW cuando exista.
    });
});