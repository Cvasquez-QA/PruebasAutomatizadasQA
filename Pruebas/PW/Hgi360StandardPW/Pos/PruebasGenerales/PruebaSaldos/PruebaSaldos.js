import { test, expect } from '@playwright/test';
import {
    abrirReportes360,
    accionFilaGrid360,
    buscarEnGrid360,
    cerrarPestana360,
    cerrarSesion360,
    filtrarPor,
    ingresarAplicacion,
    existe
} from '../../../../../../Funciones/HelpersHgi360PW.js';
import { elegirOpcion } from '../../../../../../Funciones/HelpersMaestros360PW.js';
import { abrirMaestroPos360 } from '../../../../../../Funciones/MenuMaestros360PW.js';
import { numeroDesdeTexto } from '../../../../../../Funciones/HelpersDocumentos360PW.js';
import { testPosWeb8901Config } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Saldos (test.hgi360.com, AutPos): Reportes > Inventarios > Kardex del producto 01 desde el año 2000.
// Suma las entradas y salidas del reporte, las compara con los totales del grid y con el saldo del
// producto en la bodega 01 (Maestros > Productos > saldos).
// PENDIENTE: la pantalla de reportes de la versión React no se pudo recorrer en el navegador:
// los controles se buscan por su texto (Seleccione un reporte, Año, Consultar) y las columnas por nombre.
const REPORTE = 'Kardex';
const ANIO = '2000';
const PRODUCTO = '01';
const BODEGA = '01';

const leerColumnasCliente = page => page.evaluate(() => {
    const grid = [...document.querySelectorAll('.dx-datagrid')].find(g => g.getClientRects().length > 0 && g.querySelector('tr.dx-data-row'));
    if (!grid) {
        return null;
    }
    const encabezados = [...grid.querySelectorAll('.dx-header-row td')].map(td => td.innerText.replace(/\s+/g, ' ').trim().toLowerCase());
    const filas = [...grid.querySelectorAll('tr.dx-data-row')].map(f => [...f.cells].map(c => c.innerText.trim()));
    const totales = [...grid.querySelectorAll('.dx-footer-row td')].map(td => td.innerText.trim());
    return { encabezados, filas, totales };
});

const leerSaldoBodegaCliente = (page, bodega) => page.evaluate(bodega => {
    const grid = document.querySelector('[data-testid="gridProductosSaldos"], #gridProductosSaldos');
    if (!grid) {
        return null;
    }
    const encabezados = [...grid.querySelectorAll('.dx-header-row td')].map(td => td.innerText.replace(/\s+/g, ' ').trim().toLowerCase());
    const iSaldo = encabezados.findIndex(h => h.includes('saldo') || h.includes('existencia'));
    const fila = [...grid.querySelectorAll('tr.dx-data-row')]
        .find(f => [...f.cells].some(c => c.innerText.trim() === bodega || c.innerText.trim().startsWith(`${bodega} -`)));
    return fila && iSaldo >= 0 ? fila.cells[iSaldo].innerText : null;
}, bodega);

const sumarColumna = (datos, nombre) => {
    const i = datos.encabezados.findIndex(h => h.includes(nombre));
    return i < 0 ? null : datos.filas.reduce((suma, fila) => suma + numeroDesdeTexto(fila[i]), 0);
};

async function ejecutarPrueba(page, config) {
    await ingresarAplicacion(page, config);
    await abrirReportes360(page, 'Inventarios');

    await page.locator('.dx-lookup-field').filter({ visible: true }).filter({ hasText: /Seleccione un reporte/i }).first().click({ timeout: 20000 });
    await elegirOpcion(page, REPORTE);
    const lookupProducto = page.locator('.dx-lookup, .dx-texteditor').filter({ visible: true }).filter({ hasText: /Producto/i }).locator('.dx-lookup-field');
    if (await existe(lookupProducto, 3000)) {
        await lookupProducto.first().click();
        await filtrarPor(page, PRODUCTO);
        await elegirOpcion(page, new RegExp(`^\\s*${PRODUCTO} -`));
    }
    const lookupAnio = page.locator('.dx-texteditor').filter({ visible: true }).filter({ hasText: /Año/i }).locator('.dx-lookup-field, .dx-dropdowneditor-input-wrapper');
    if (await existe(lookupAnio, 3000)) {
        await lookupAnio.nth(0).click();
        await elegirOpcion(page, ANIO);
    }
    await page.locator('.dx-button').filter({ visible: true }).filter({ hasText: /Consultar|Generar/i }).nth(0).click();
    await page.waitForTimeout(8000);

    let datos = null;
    for (const inicio = Date.now(); !datos && Date.now() - inicio < 60000;) {
        datos = await leerColumnasCliente(page);
        if (!datos) {
            await page.waitForTimeout(2000);
        }
    }
    expect(datos, 'El reporte Kardex no trajo movimientos').toBeTruthy();
    const entradas = sumarColumna(datos, 'entrada');
    const salidas = sumarColumna(datos, 'salida');
    expect(entradas, 'El reporte no tiene la columna Entradas').not.toEqual(null);
    expect(salidas, 'El reporte no tiene la columna Salidas').not.toEqual(null);

    const iEntrada = datos.encabezados.findIndex(h => h.includes('entrada'));
    const iSalida = datos.encabezados.findIndex(h => h.includes('salida'));
    if (datos.totales.length) {
        expect(numeroDesdeTexto(datos.totales[iEntrada]), 'El total de entradas del reporte no es la suma de los movimientos').toEqual(entradas);
        expect(numeroDesdeTexto(datos.totales[iSalida]), 'El total de salidas del reporte no es la suma de los movimientos').toEqual(salidas);
    }
    await cerrarPestana360(page);

    // Saldo del producto en la bodega
    await abrirMaestroPos360(page, 'Productos', 'productos');
    await buscarEnGrid360(page, 'gridProductos', PRODUCTO);
    await accionFilaGrid360(page, 'gridProductos', PRODUCTO, 'Editar');
    let saldo = null;
    for (const inicio = Date.now(); saldo === null && Date.now() - inicio < 15000;) {
        saldo = await leerSaldoBodegaCliente(page, BODEGA);
        if (saldo === null) {
            await page.waitForTimeout(1000);
        }
    }
    expect(saldo, `No se encontró la bodega ${BODEGA} en los saldos del producto ${PRODUCTO}`).not.toEqual(null);
    expect(numeroDesdeTexto(saldo), 'El saldo del producto no coincide con Entradas - Salidas del Kardex').toEqual(entradas - salidas);

    await cerrarPestana360(page);
    await cerrarSesion360(page);
}

test.describe('Prueba Saldos Happgi Pos - Test Hgi360 Standard', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPosWeb8901Config.pagina);
    });

    test('Prueba sumatoria moviminetos reporte Inventario - Test Hgi360 Standard', async ({ page }) => {
        await ejecutarPrueba(page, testPosWeb8901Config);
    });
});
