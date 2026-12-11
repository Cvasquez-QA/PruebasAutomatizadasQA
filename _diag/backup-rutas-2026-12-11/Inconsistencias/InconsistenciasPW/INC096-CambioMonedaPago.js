import { test, expect } from '@playwright/test';
import {
    abrirMaestros360,
    abrirMovimientos360,
    accionFilaGrid360,
    buscarEnGrid360,
    cerrarPestana360,
    cerrarSesion360,
    elegirEnLookup360,
    ingresarAplicacion,
    parseTextoNumerico,
    parseValorNumerico,
    textoExacto,
    escribir
} from '../../Funciones/HelpersHgi360PW.js';
import {
    agregarLineaDocumento,
    eliminarDocumentoSiExiste360,
    elegirTerceroDocumento,
    esperarTotalDocumento,
    guardarDocumento360,
    nuevoDocumento360
} from '../../Funciones/HelpersDocumentos360PW.js';
import { testAdminConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';

const TX_DOC = ['01FE', /^\s*01FE -/i];
const TERCERO = '1000099598';
const MONEDA = 'DOLAR';
const TX_PAGO = 'Recibo caja dolar';

async function filasCambio(page) {
    return page.evaluate(() => {
        const grid = document.querySelector('#gridMonedaCambio, [data-testid="gridMonedaCambio"]');
        return grid
            ? Array.from(grid.querySelectorAll('tr.dx-data-row')).map(f => Array.from(f.cells).map(c => c.innerText.trim()))
            : null;
    });
}

async function filasListaPagos(page, buscado) {
    return page.evaluate(b => Array.from(document.querySelectorAll('tr.dx-data-row'))
        .filter(f => f.getClientRects().length && Array.from(f.cells).some(c => c.innerText.trim() === b))
        .map(f => Array.from(f.cells).map(c => c.innerText.trim())), buscado);
}

async function leerTrm(page) {
    await abrirMaestros360(page, 'Monedas');
    await buscarEnGrid360(page, 'gridMonedas', MONEDA);
    await page.waitForTimeout(1500);
    await accionFilaGrid360(page, 'gridMonedas', MONEDA, 'Editar');
    await page.waitForTimeout(2000);
    const filas = await filasCambio(page);
    expect(filas && filas.length > 0,
        `La moneda ${MONEDA} no tiene TRM registrada (grid de cambios: ${JSON.stringify(filas)})`).toBeTruthy();
    const numeros = filas[0].map(parseTextoNumerico).filter(n => n > 1);
    expect(numeros.length, `No se pudo leer la TRM de ${MONEDA}: ${filas[0].join(' | ')}`).toBeGreaterThan(0);
    const cancelar = page.locator('[id^="BtnCancelarMoneda"]').filter({ visible: true });
    if (await cancelar.count() > 0) {
        await cancelar.first().click();
    }
    await cerrarPestana360(page);
    return numeros[numeros.length - 1];
}

async function crearFacturaEnDolares(page) {
    await nuevoDocumento360(page, TX_DOC[0], TX_DOC[1]);
    await elegirTerceroDocumento(page, TERCERO);
    await page.locator('#tabs_documento_Ubicacion').click();
    await elegirEnLookup360(page, '#Documento_Moneda', MONEDA);
    const numero = await guardarDocumento360(page);
    await agregarLineaDocumento(page, '010203', { cantidad: 1, valor: 1000 });
    const total = await esperarTotalDocumento(page, v => v > 0, 'El total de la factura quedó en 0');
    await page.locator('#BtnGuardarDocumento_btn').filter({ visible: true }).click();
    await page.waitForTimeout(4000);
    await cerrarPestana360(page);
    return { numero, total };
}

async function abrirNuevoPago(page) {
    await abrirMovimientos360(page, 'Pagos');
    await page.locator('[id^="BtnNuevoDocumentosPago"]').filter({ visible: true }).first().click({ timeout: 20000 });
    await elegirEnLookup360(page, '#TxtDocumentosPago_Transaccion', TX_PAGO, 'dolar');
}

async function crearPagoEnDolares(page, factura) {
    await abrirNuevoPago(page);
    await elegirEnLookup360(page, '#TxtDocumentosPago_Tercero', TERCERO, TERCERO);
    await elegirEnLookup360(page, '#TxtDocumentosPago_Moneda', MONEDA);
    await page.locator('#BtnGrabarDocumentosPago_btn, #BtnGrabarDocumentosPago').filter({ visible: true }).first().click();
    await page.waitForTimeout(4000);
    const numeroPago = page.locator('#TxtDocumentosPago_Documento .dx-texteditor-input');
    const numero = await numeroPago.inputValue();
    expect(numero, 'El recibo no quedó con número de documento').toBeTruthy();
    await expect(page.locator('#gridCartera tr.dx-data-row').first(), 'No cargó la cartera del tercero')
        .toBeAttached({ timeout: 15000 });
    await escribir(page.locator('#gridCartera .dx-datagrid-search-panel .dx-texteditor-input'), String(factura.numero));
    await page.waitForTimeout(2500);
    const fila = page.locator('#gridCartera tr.dx-data-row')
        .filter({ has: page.locator('td').filter({ hasText: textoExacto(String(factura.numero)) }) })
        .first();
    await expect(fila, `No se encontró la factura ${factura.numero} en la cartera`).toBeAttached({ timeout: 15000 });
    await fila.locator('[aria-label="Descargar Documento"]').click();
    await page.waitForTimeout(2000);
    for (const [campo, valor] of [
        ['#txtDocPago_Banco_FormaPago_cursor_1', '01'],
        ['#txtDocPago_Banco_Banco_cursor_1', '01'],
        ['#txtdocumento_DocRef_pago_DocRef_cursor_1', factura.numero],
        ['#txtDocPago_Banco_Naturaleza_cursor_1', '1'],
        ['#txtdocumento_banco_pago_Valor_cursor_1', factura.total]
    ]) {
        await escribir(page.locator(campo), String(valor));
        await page.keyboard.press('Enter');
        await page.waitForTimeout(800);
    }
    await page.keyboard.press('Enter');
    await page.waitForTimeout(3000);
    const diferencia = await parseValorNumerico(page, '#TxtDocumentosPago_Diferencia .dx-texteditor-input');
    expect(diferencia, `La diferencia del pago debe ser 0 (quedó en ${diferencia})`).toEqual(0);
    await page.locator('#BtnGrabarDocumentosPago_btn, #BtnGrabarDocumentosPago').filter({ visible: true }).first().click();
    await page.waitForTimeout(3000);
    await cerrarPestana360(page);
    return numero;
}

async function eliminarPago(page, numero) {
    const numeroPago = page.locator('#TxtDocumentosPago_Documento .dx-texteditor-input');
    const confirmar = page.locator('button.swal2-confirm').filter({ visible: true });
    await abrirNuevoPago(page);
    await escribir(numeroPago, String(numero));
    await page.keyboard.press('Enter');
    await page.waitForTimeout(3000);
    if (await numeroPago.inputValue() === String(numero)) {
        await page.locator('#BtnAnularDocumentosPago_btn, #BtnAnularDocumentosPago').filter({ visible: true }).first().click();
        await confirmar.first().click({ timeout: 10000 });
        await page.waitForTimeout(3000);
    }
    await cerrarPestana360(page);
}

test.describe('INC096 Cambio moneda pago Admin - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('INC096 Cambio moneda pago', async ({ page }) => {
        await ingresarAplicacion(page, testAdminConfig);
        const trm = await leerTrm(page);
        let factura = null;
        let pago = null;
        let filas = [];
        try {
            factura = await crearFacturaEnDolares(page);
            pago = await crearPagoEnDolares(page, factura);
            await abrirMovimientos360(page, 'Pagos');
            await page.waitForTimeout(3000);
            const buscador = page.locator('.dx-datagrid-search-panel .dx-texteditor-input').filter({ visible: true });
            if (await buscador.count() > 0) {
                await escribir(buscador.first(), String(pago));
                await page.waitForTimeout(2500);
            }
            filas = await filasListaPagos(page, String(pago));
            await cerrarPestana360(page);
        } finally {
            if (pago) {
                await eliminarPago(page, pago);
            }
            if (factura) {
                await nuevoDocumento360(page, TX_DOC[0], TX_DOC[1]);
                await eliminarDocumentoSiExiste360(page, TX_DOC[0], TX_DOC[1], factura.numero);
            }
        }
        const esperado = Math.trunc(factura.total * trm);
        expect(filas.length, `El recibo ${pago} no aparece en la lista de pagos`).toBeGreaterThan(0);
        expect(filas[0].map(parseTextoNumerico).includes(esperado),
            `La lista de pagos no muestra el valor convertido ${esperado} (= ${factura.total} x TRM ${trm}); fila: ${filas[0].join(' | ')}`)
            .toBeTruthy();
        await cerrarSesion360(page);
    });
});