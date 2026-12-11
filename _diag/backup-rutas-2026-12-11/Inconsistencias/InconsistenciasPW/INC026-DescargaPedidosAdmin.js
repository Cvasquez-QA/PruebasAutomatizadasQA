import { test, expect } from '@playwright/test';
import { testAdminConfig, testHappgiAdminConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';
import { cerrarSesion360, ingresarAplicacion, escribir, existe } from '../../Funciones/HelpersHgi360PW.js';
import {
    agregarLineaDocumento,
    cargarPedidoEnDocumento360,
    eliminarDocumentoActual360,
    eliminarDocumentoSiExiste360,
    esperarLineasDocumento,
    guardarDocumento360,
    nuevoDocumento360
} from '../../Funciones/HelpersDocumentos360PW.js';

/**
 * Hgi360 (ERP web): pedido INC026P con 3 de 010203; factura INC026F que descarga ese pedido
 * y debe quedar con la línea del pedido. Se eliminan la factura y el pedido.
 */

async function ejecutarPrueba360(page, config) {
    await ingresarAplicacion(page, config);
    await nuevoDocumento360(page, 'INC026P', 'INC026P');
    const pedido = await guardarDocumento360(page);
    let factura = null;

    try {
        await agregarLineaDocumento(page, '010203', { cantidad: '3' });
        await escribir(page.locator('#txtDocumento_Observaciones .dx-texteditor-input'), 'Prueba observacion INC026');
        await page.locator('#BtnGuardarDocumento_btn').filter({ visible: true }).click();
        await page.waitForTimeout(2000);

        await nuevoDocumento360(page, 'INC026F', 'INC026F', { abrir: false });
        factura = await guardarDocumento360(page);
        await cargarPedidoEnDocumento360(page, pedido);
        const lineas = await esperarLineasDocumento(page, 1, `La factura no cargó la línea del pedido ${pedido}`);
        expect(lineas[0].producto, 'No se encontró el producto del pedido en la factura').toBe('010203');
        expect(lineas[0].num.cantidad, 'La cantidad descargada no es la del pedido').toBe(3);
    } finally {
        const cancelarPopup = page.locator('.dx-overlay-content').filter({ visible: true }).locator('.dx-button').filter({ hasText: 'Cancelar' });
        if (await existe(cancelarPopup, 2000)) {
            await cancelarPopup.nth(0).click();
            await page.waitForTimeout(1000);
        }
        if (factura) {
            await eliminarDocumentoActual360(page);
        }
        await eliminarDocumentoSiExiste360(page, 'INC026P', 'INC026P', pedido);
    }
    await cerrarSesion360(page);
}

test.describe('Prueba Descarga Pedido Admin - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('Prueba Descarga Pedido Admin - Test Hgi360', async ({ page }) => {
        await ejecutarPrueba360(page, testAdminConfig);
    });
});

test.describe.skip('Prueba Descarga Pedido Admin HappgiTest', () => {
    test('Prueba Descarga Pedido Happgi Admin', async ({ page }) => {
        await page.goto(testHappgiAdminConfig.pagina);
        // Pendiente: migrar con HelpersHappgiPW cuando exista.
    });
});