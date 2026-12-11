import { test, expect } from '@playwright/test';
import { testPosWebConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';
import {
    abrirMovimientos360,
    abrirTransaccion,
    buscarConsecutivoDoc,
    cerrarSesion360,
    descargarUnSoloPedido,
    elegirEnLookup360,
    eliminarDocumento,
    escribir,
    esperarValorVisible,
    existe,
    ingresarAplicacion,
    ingresarDetalle,
    parseValorNumerico
} from '../../Funciones/HelpersHgi360PW.js';

/**
 * INC03 - Descarga de pedidos en una factura (test.hgi360.com, POS > Movimientos > Documentos).
 * Crea un pedido 07QA, lo descarga en una factura 01QA y valida que la factura traiga el producto
 * y la cantidad del pedido. Borra la factura y el pedido.
 */

const TERCERO = '811021438 - HGI S.A.S';

async function encabezado(page, transaccion, referencia = null) {
    const btnGuardar = page.locator('#BtnGuardarDocumento_btn').filter({ visible: true });
    const toastError = page.locator('.erp-toast[data-type="error"]').filter({ visible: true });

    await abrirTransaccion(page, transaccion);
    await elegirEnLookup360(page, '#Documento_Tercero', TERCERO, 'hgi');
    if (referencia) {
        await escribir(page.locator('#txtDocumento_Referencia .dx-texteditor-input'), referencia);
    }
    await btnGuardar.click();
    await page.waitForTimeout(2000);
    if (await existe(toastError, 1000)) {
        expect(false, `No se guardó el encabezado ${transaccion}: ${(await toastError.innerText()).trim()}`).toBeTruthy();
    }
}

test.describe('Inconsistencias Erp Web', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPosWebConfig.pagina);
    });

    test('INC03-DescargaPedidosPos', async ({ page }) => {
        const btnNuevo = page.locator('#BtnNuevoDocumento_btn, #BtnNuevoDocumento').filter({ visible: true });
        const btnGuardar = page.locator('#BtnGuardarDocumento_btn').filter({ visible: true });

        await ingresarAplicacion(page, testPosWebConfig);
        await abrirMovimientos360(page, 'Documentos');

        await btnNuevo.click({ timeout: 15000 });
        await encabezado(page, '07QA');

        let numeropedido = (await page.locator('#txtDocumento .dx-texteditor-input').inputValue() || '').trim();
        if (!numeropedido) {
            const panel = await page.locator('#PnlGestionDocumentos').innerText();
            numeropedido = (panel.match(/[ÚU]ltimo documento:\s*(\d+)/i) || [])[1] || '';
        }
        expect(numeropedido, 'No se capturó el consecutivo del pedido').not.toBe('');

        let facturaCreada = false;
        try {
            await ingresarDetalle(page, '010203', '10');
            await btnGuardar.click();
            await page.waitForTimeout(2000);

            await btnNuevo.click();
            await encabezado(page, '01QA', String(Date.now()).slice(-7));
            facturaCreada = true;

            await descargarUnSoloPedido(page, numeropedido);
            await page.waitForTimeout(2000);
            const total = await parseValorNumerico(page, '#txtDocumento_Total .dx-texteditor-input');
            expect(total, `La factura quedó en 0 después de descargar el pedido ${numeropedido}`).toBeGreaterThan(0);
            await esperarValorVisible(page, '010203');
            await esperarValorVisible(page, '10,00');
        } finally {
            const cancelarPedidos = page.locator('#btnCancelarPedidos_documentos_btn').filter({ visible: true });
            if (await existe(cancelarPedidos, 1000)) {
                await cancelarPedidos.click();
                await page.waitForTimeout(1000);
            }
            if (facturaCreada) {
                await eliminarDocumento(page).catch(() => undefined);
            }
            await btnNuevo.click().catch(() => undefined);
            await abrirTransaccion(page, '07QA').catch(() => undefined);
            await buscarConsecutivoDoc(page, numeropedido).catch(() => undefined);
            await eliminarDocumento(page).catch(() => undefined);
        }

        await cerrarSesion360(page);
    });
});