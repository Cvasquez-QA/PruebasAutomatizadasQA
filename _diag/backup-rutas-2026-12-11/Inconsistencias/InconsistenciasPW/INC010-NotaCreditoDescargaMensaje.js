import { test, expect } from '@playwright/test';
import { testPosWebConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';
import { cerrarSesion360, elegirEnLookup360, escribir, existe, ingresarAplicacion } from '../../Funciones/HelpersHgi360PW.js';
import {
    TX_NOTA_PV,
    TX_NOTA_PV_FILTRO,
    TX_PV,
    TX_PV_FILTRO,
    abrirPuntoDeVenta360,
    agregarProductoPV,
    elegirTransaccionPV,
    eliminarTemporalPV,
    limpiarTemporalPV,
    salirPuntoDeVenta360,
    validarReferenciaNotaPV
} from '../../Funciones/HelpersPos360PW.js';

/**
 * INC10 - Al cargar el documento de referencia en la nota crédito del Punto de Venta debe salir
 * "Desea cargar el detalle del documento" (test.hgi360.com, POS).
 */

const TERCERO = '811021438 - HGI S.A.S';

test.describe('Inconsistencias Erp Web', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPosWebConfig.pagina);
    });

    test('INC10-NotaCreditoDescargaMensaje', async ({ page }) => {
        const documentoNew = page.locator('#txtPuntoDeVenta_DocumentoNew .dx-texteditor-input');
        const confirmar = page.locator('button.swal2-confirm').filter({ visible: true });

        await ingresarAplicacion(page, testPosWebConfig);
        await abrirPuntoDeVenta360(page);
        await validarReferenciaNotaPV(page);
        await elegirTransaccionPV(page);
        await limpiarTemporalPV(page);
        await agregarProductoPV(page, '010203', '1');
        const temporal = (await documentoNew.inputValue()).trim();
        expect(temporal, 'No se capturó el número del documento temporal').not.toBe('');

        try {
            await elegirTransaccionPV(page, TX_NOTA_PV_FILTRO, TX_NOTA_PV);
            await elegirEnLookup360(page, '#PuntoDeVenta_Tercero', TERCERO, 'hgi');
            await elegirEnLookup360(page, '#PuntoDeVenta_NotasDIAN', '6 - Otros');
            await elegirEnLookup360(page, '#PuntoDeVenta_transaccion_ref', TX_PV, TX_PV_FILTRO);
            await escribir(page.locator('#PuntoDeVenta_documento_ref .dx-texteditor-input'), temporal);
            await page.locator('#PuntoDeVenta_documento_ref .dx-icon-arrowdown').filter({ visible: true }).click();
            await expect(
                page.locator('.swal2-popup').filter({ visible: true }).filter({ hasText: 'Desea cargar el detalle del documento' }),
                'No salió el mensaje "Desea cargar el detalle del documento"'
            ).toBeAttached({ timeout: 10000 });
            await confirmar.click();
            await page.waitForTimeout(3000);
        } finally {
            if (await existe(confirmar, 1000)) {
                await confirmar.click();
                await page.waitForTimeout(1000);
            }
            await eliminarTemporalPV(page).catch(() => undefined);
            await elegirTransaccionPV(page).catch(() => undefined);
            await limpiarTemporalPV(page).catch(() => undefined);
        }

        await salirPuntoDeVenta360(page);
        await cerrarSesion360(page);
    });
});