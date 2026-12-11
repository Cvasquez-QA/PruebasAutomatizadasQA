import { test, expect } from '@playwright/test';
import { testPosWebConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';
import { cerrarSesion360, existe, ingresarAplicacion } from '../../Funciones/HelpersHgi360PW.js';
import {
    abrirPagoPV,
    abrirPuntoDeVenta360,
    agregarProductoPV,
    cancelarPagoPV,
    cerrarAvisoPV,
    crearNotaCreditoPV,
    elegirTransaccionPV,
    eliminarPagosPV,
    eliminarTemporalPV,
    leerPagoPV,
    limpiarTemporalPV,
    salirPuntoDeVenta360,
    validarReferenciaNotaPV
} from '../../Funciones/HelpersPos360PW.js';

/**
 * INC14 - Pago de una nota crédito con la tecla F8 enviada al documento (keydown en document):
 * el cambio debe quedar en 0 (test.hgi360.com, POS).
 */

test.describe('Inconsistencias Erp Web', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPosWebConfig.pagina);
    });

    test('INC14-PagoNotaValorCambioTeclaF8', async ({ page }) => {
        const documentoNew = page.locator('#txtPuntoDeVenta_DocumentoNew .dx-texteditor-input');
        const modalPago = page.locator('#PuntoDeVenta_ModalPagoDocumento').filter({ visible: true });

        await ingresarAplicacion(page, testPosWebConfig);
        await abrirPuntoDeVenta360(page);
        await validarReferenciaNotaPV(page);
        await elegirTransaccionPV(page);
        await limpiarTemporalPV(page);
        await agregarProductoPV(page, 'pp01', '1');
        const temporal = (await documentoNew.inputValue()).trim();
        expect(temporal, 'No se capturó el número del documento temporal').not.toBe('');

        try {
            await crearNotaCreditoPV(page, temporal);
            await abrirPagoPV(page);
            await page.evaluate(() => {
                document.dispatchEvent(new KeyboardEvent('keydown', { key: 'F8', bubbles: true }));
            });
            await page.waitForTimeout(3000);
            const { cambio } = await leerPagoPV(page);
            expect(cambio, `No quedó el cambio en 0 al pagar la nota con F8 (cambio: ${cambio})`).toBe(0);
        } finally {
            await cerrarAvisoPV(page);
            if (await existe(modalPago, 1000)) {
                await eliminarPagosPV(page).catch(() => undefined);
                await cancelarPagoPV(page).catch(() => undefined);
            }
            await eliminarTemporalPV(page).catch(() => undefined);
            await elegirTransaccionPV(page).catch(() => undefined);
            await limpiarTemporalPV(page).catch(() => undefined);
        }

        await salirPuntoDeVenta360(page);
        await cerrarSesion360(page);
    });
});