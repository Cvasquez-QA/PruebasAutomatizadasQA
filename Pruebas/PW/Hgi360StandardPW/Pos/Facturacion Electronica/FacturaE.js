import { test, expect } from '@playwright/test';
import {
    cerrarPestana360,
    cerrarSesion360,
    ingresarAplicacion,
    TX_DOCUMENTO,
    TX_DOCUMENTO_TEXTO,
    TERCERO,
    PRODUCTO,
    escribir,
    existe,
    abrirFacturacionElectronica360
} from '../../../../../Funciones/HelpersHgi360PW.js';

import {
    nuevoDocumento360,
    elegirTerceroDocumento,
    guardarDocumento360,
    agregarLineaDocumento,
    esperarTotalDocumento,
    enviarDocumentoDian360
} from '../../../../../Funciones/HelpersDocumentos360PW.js';
import { testPosWeb8901Config } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Facturación Electrónica (test.hgi360.com, AutPos):
// crea una factura 01FE con el producto 010203, la envía a la DIAN desde el documento y valida que
// aparezca en Facturación Electrónica > Factura E. La factura enviada queda creada (no se puede borrar).
// PENDIENTE: validar en el navegador los selectores de la pantalla Factura E (se busca el número en el grid).

async function ejecutarPrueba(page, config) {
    await ingresarAplicacion(page, config);
    await nuevoDocumento360(page, TX_DOCUMENTO, TX_DOCUMENTO_TEXTO);
    await elegirTerceroDocumento(page, TERCERO);
    const numero = await guardarDocumento360(page);
    await agregarLineaDocumento(page, PRODUCTO, { cantidad: '1', valor: '1000' });
    await esperarTotalDocumento(page, total => total > 0, 'El total de la factura quedó en 0');
    await guardarDocumento360(page);

    const mensaje = await enviarDocumentoDian360(page);
    expect(/error|no se pudo|rechaz/i.test(mensaje), `No se pudo enviar la factura: ${mensaje}`).toBeFalsy();
    await cerrarPestana360(page);

    await abrirFacturacionElectronica360(page, 'Factura E');
    await page.waitForTimeout(4000);
    const buscador = page.locator('.dx-datagrid-search-panel .dx-texteditor-input').filter({ visible: true });
    if (await existe(buscador, 10000)) {
        await escribir(buscador, String(numero));
        await page.waitForTimeout(2000);
    }
    await expect(page.locator('tr.dx-data-row td').filter({ visible: true }).filter({ hasText: String(numero) }).first(), `La factura ${numero} no aparece en Factura E`).toBeAttached({ timeout: 15000 });

    await cerrarPestana360(page);
    await cerrarSesion360(page);
}

test.describe('Prueba FacturaE ERP POS - Test Hgi360 Standard', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPosWeb8901Config.pagina);
    });

    test('Prueba Factura E POS ERP - Test Hgi360 Standard', async ({ page }) => {
        await ejecutarPrueba(page, testPosWeb8901Config);
    });
});
