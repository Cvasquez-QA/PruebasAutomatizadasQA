import { test, expect } from '@playwright/test';
import {
    abrirMaestros360,
    accionFilaGrid360,
    buscarEnGrid360,
    cerrarPestana360,
    cerrarSesion360,
    elegirEnLookup360,
    ingresarAplicacion,
    parseTextoNumerico,
    textoExacto,
    escribir
} from '../../Funciones/HelpersHgi360PW.js';
import {
    agregarLineaDocumento,
    eliminarDocumentoActual360,
    guardarDocumento360,
    nuevoDocumento360
} from '../../Funciones/HelpersDocumentos360PW.js';
import { testHappgiAdminConfig, testAdminConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * INC083 - Un documento de entrada (TX 05QA) con bodega 01 en el encabezado debe sumar el saldo del producto
 * en esa bodega. Se compara el saldo de 010202 en la bodega 01 antes y después; el documento se elimina.
 */
const PRODUCTO = '010202';
const BODEGA = '01 - PRINCIPAL';
const CODIGO_BODEGA = '01';
const CANTIDAD = 10;

async function leerSaldoBodega(page, bodega) {
    return page.evaluate(bodegaCodigo => {
        const grid = document.getElementById('gridProductosSaldos');
        if (!grid || !grid.querySelector('.dx-header-row')) {
            return null;
        }
        const encabezados = Array.from(grid.querySelectorAll('.dx-header-row td')).map(td => td.innerText.trim().toLowerCase());
        const iSaldo = encabezados.indexOf('saldo');
        const iBodega = encabezados.indexOf('bodega');
        if (iSaldo < 0 || iBodega < 0) {
            return null;
        }
        const fila = Array.from(grid.querySelectorAll('tr.dx-data-row'))
            .find(f => f.cells[iBodega] && f.cells[iBodega].innerText.trim() === bodegaCodigo);
        return fila ? fila.cells[iSaldo].innerText.trim() : '0';
    }, bodega);
}

async function leerSaldoProducto(page) {
    const filasProductos = page.locator('[data-testid="gridProductos"]').filter({ visible: true }).locator('tr.dx-data-row');
    const pestanaSaldos = page.locator('[role="tab"]').filter({ visible: true }).filter({ hasText: textoExacto('Saldos') });

    await abrirMaestros360(page, 'Productos', 'productos');
    await buscarEnGrid360(page, 'gridProductos', PRODUCTO);
    for (const inicio = Date.now(); Date.now() - inicio < 15000;) {
        if (await filasProductos.count() === 1
            && await filasProductos.first().locator('td').filter({ hasText: textoExacto(PRODUCTO) }).count() > 0) {
            break;
        }
        await page.waitForTimeout(500);
    }
    await page.waitForTimeout(1000);
    await accionFilaGrid360(page, 'gridProductos', PRODUCTO, 'Editar');
    await pestanaSaldos.first().click({ timeout: 15000 });
    await expect(page.locator('#gridProductosSaldos'), 'No se ve la grid de saldos del producto').toBeVisible({ timeout: 15000 });

    const refrescar = page.locator('#gridProductosSaldos .dx-icon-refresh').filter({ visible: true });
    if (await refrescar.count() > 0) {
        await refrescar.first().click();
    }
    await page.waitForTimeout(3000);
    const texto = await leerSaldoBodega(page, CODIGO_BODEGA);
    expect(texto, `No se pudo leer el saldo del producto ${PRODUCTO}`).not.toBeNull();
    await cerrarPestana360(page);
    return parseTextoNumerico(texto);
}

async function ejecutarPrueba360(page, config) {
    await ingresarAplicacion(page, config);
    const saldoInicial = await leerSaldoProducto(page);

    await nuevoDocumento360(page, '05QA', /^\s*05QA -/);
    await elegirEnLookup360(page, '#Documento_Bodega', BODEGA);
    const numero = await guardarDocumento360(page);
    let saldoFinal = null;
    try {
        await agregarLineaDocumento(page, PRODUCTO, { cantidad: CANTIDAD, valor: 1000 });
        await cerrarPestana360(page);
        saldoFinal = await leerSaldoProducto(page);
    } finally {
        await nuevoDocumento360(page, '05QA', /^\s*05QA -/);
        await escribir(page.locator('#txtDocumento .dx-texteditor-input'), String(numero));
        await page.keyboard.press('Enter');
        await page.waitForTimeout(3000);
        const campoDoc = page.locator('#txtDocumento .dx-texteditor-input');
        if (await campoDoc.inputValue() === String(numero)) {
            await eliminarDocumentoActual360(page);
        }
        await cerrarPestana360(page);
    }
    expect(saldoFinal,
        `El saldo de ${PRODUCTO} en la bodega ${CODIGO_BODEGA} no aumentó en ${CANTIDAD} (antes ${saldoInicial}, después ${saldoFinal})`)
        .toEqual(saldoInicial + CANTIDAD);
    await cerrarSesion360(page);
}

test.describe.skip('Prueba Documentos testHappgi Admin', () => {
    test('Prueba Documentos testhappgi admin', async ({ page }) => {
        await page.goto(testHappgiAdminConfig.pagina);
        // Pendiente: migrar con HelpersHappgiPW cuando exista.
    });
});

test.describe('Prueba INC083 Saldos a bodega Admin - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('Prueba INC083 Saldos a bodega Admin - Test Hgi360', async ({ page }) => {
        await ejecutarPrueba360(page, testAdminConfig);
    });
});