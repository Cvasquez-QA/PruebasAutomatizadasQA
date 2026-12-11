import { test, expect } from '@playwright/test';
import {
    abrirMaestros360,
    accionFilaGrid360,
    buscarEnGrid360,
    cancelarMaestro360,
    cerrarSesion360,
    ingresarAplicacion,
    existe
} from '../../Funciones/HelpersHgi360PW.js';
import { testAdminConfig, testHappgiAdminConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * INC118 - Neteo de saldos del producto (09-nov-2026).
 * Se identificó que no se estaban neteando las cantidades (saldos) del producto 010203 en la bodega 0: en la
 * pestaña Saldos aparecían dos registros con los mismos valores que solo cambiaban en la columna Saldo.
 *
 * La prueba abre el producto, va a la pestaña Saldos y revisa TODOS los registros (todas las páginas del grid):
 * - Agrupa los registros por todas sus columnas menos las de saldo. Si dos o más registros caen en el mismo grupo,
 *   el saldo no se neteó y la prueba falla mostrando los registros repetidos.
 * - La bodega 0 se revisa siempre y se deja en consola lo que tiene, para poder compararlo con producción.
 * Antes de validar pulsa "Actualizar" en el grid de saldos y espera a que vuelvan a cargar los registros
 * (09-nov-2026, a pedido de QA). No guarda nada en el producto.
 */

const PRODUCTO = '010203';
const BODEGA = '0';
const COLUMNAS_SALDO = /saldo/i;

async function leerPaginaSaldos(page) {
    return page.evaluate(() => {
        const txt = e => ((e && e.textContent) || '').replace(/\s+/g, ' ').trim();
        const visible = e => !!(e && e.getClientRects().length);
        const grids = Array.prototype.filter.call(
            document.querySelectorAll('[data-testid="gridProductosSaldos"], #gridProductosSaldos'), visible);
        const grid = grids[0];
        if (!grid) {
            return null;
        }
        const encabezados = {};
        Array.prototype.forEach.call(grid.querySelectorAll('.dx-header-row td'), (td, i) => {
            const indice = td.getAttribute('aria-colindex') || String(i + 1);
            encabezados[indice] = txt(td);
        });
        const filas = Array.prototype.filter.call(grid.querySelectorAll('tr.dx-data-row'), visible).map(tr => {
            const fila = {};
            Array.prototype.forEach.call(tr.querySelectorAll('td'), (td, i) => {
                const indice = td.getAttribute('aria-colindex') || String(i + 1);
                const nombre = encabezados[indice];
                if (nombre) {
                    fila[nombre] = txt(td);
                }
            });
            return fila;
        });
        const pager = grid.querySelector('.dx-pager');
        return { encabezados: Object.keys(encabezados).map(k => encabezados[k]).filter(Boolean), filas, paginas: pager ? txt(pager) : '' };
    });
}

async function leerTodosLosSaldos(page, gridSaldos) {
    const todas = [];
    let encabezados = [];
    for (let pagina = 1; pagina <= 50; pagina++) {
        const lectura = await leerPaginaSaldos(page);
        expect(lectura, 'No se encontró el grid de saldos del producto').toBeTruthy();
        encabezados = lectura.encabezados;
        todas.push(...lectura.filas);
        const siguiente = gridSaldos.locator('.dx-pager .dx-next-button').filter({ visible: true });
        if (!await existe(siguiente.first())) {
            break;
        }
        const disabled = await siguiente.first().evaluate(el => el.classList.contains('dx-button-disable'));
        if (disabled) {
            break;
        }
        await siguiente.first().click();
        await page.waitForTimeout(1500);
    }
    return { encabezados, filas: todas };
}

async function actualizarSaldos(page, gridSaldos) {
    await expect(gridSaldos.locator('tr.dx-data-row, .dx-datagrid-nodata').filter({ visible: true }).first())
        .toBeAttached({ timeout: 30000 });
    const actualizar = gridSaldos.locator('[aria-label="Actualizar"], .dx-icon-refresh').filter({ visible: true });
    await expect(actualizar.first(), 'No está el botón Actualizar del grid de saldos del producto').toBeAttached({ timeout: 15000 });
    await actualizar.first().click();
    await page.waitForTimeout(3000);
    const aviso = page.locator('.swal2-popup').filter({ visible: true });
    if (await existe(aviso.first())) {
        console.log(`[INC118] Aviso al actualizar saldos: ${(await aviso.first().innerText()).replace(/\s+/g, ' ')}`);
        const confirmar = page.locator('button.swal2-confirm').filter({ visible: true });
        if (await existe(confirmar.first())) {
            await confirmar.first().click();
        }
    }
    const cargando = gridSaldos.locator('.dx-loadpanel-content, .dx-datagrid-loadpanel').filter({ visible: true });
    await expect(cargando.first()).toHaveCount(0, { timeout: 60000 });
    await expect(gridSaldos.locator('tr.dx-data-row, .dx-datagrid-nodata').filter({ visible: true }).first())
        .toBeAttached({ timeout: 30000 });
    await page.waitForTimeout(2000);
}

async function validarNeteo(page, gridSaldos, ambiente) {
    await actualizarSaldos(page, gridSaldos);
    const { encabezados, filas } = await leerTodosLosSaldos(page, gridSaldos);
    const columnaBodega = encabezados.find(c => /bodega/i.test(c));
    const columnasLlave = encabezados.filter(c => !COLUMNAS_SALDO.test(c));
    console.log(`[INC118] ${ambiente} - columnas: ${encabezados.join(' | ')}`);
    console.log(`[INC118] ${ambiente} - registros en Saldos del producto ${PRODUCTO}: ${filas.length}`);

    expect(filas.length, `El producto ${PRODUCTO} no tiene registros en la pestaña Saldos`).toBeGreaterThan(0);
    expect(columnaBodega, `El grid de saldos no tiene columna Bodega (columnas: ${encabezados.join(' | ')})`).toBeTruthy();

    const esBodega = (valor, codigo) => new RegExp(`^${codigo}(\\s|-|$)`).test(valor || '');
    const filasBodega = filas.filter(f => esBodega(f[columnaBodega], BODEGA));
    console.log(`[INC118] ${ambiente} - registros de la bodega ${BODEGA}: ${JSON.stringify(filasBodega)}`);

    const columnasSaldo = encabezados.filter(c => COLUMNAS_SALDO.test(c));
    const grupos = {};
    filas.forEach(f => {
        const llave = columnasLlave.map(c => `${c}=${f[c]}`).join(' | ');
        (grupos[llave] = grupos[llave] || []).push(f);
    });
    const gruposRepetidos = Object.keys(grupos).filter(k => grupos[k].length > 1);
    const describir = k => `[${k}] aparece ${grupos[k].length} veces con ` +
        grupos[k].map(f => columnasSaldo.map(c => `${c}: ${f[c]}`).join(', ')).join(' / ');
    const repetidos = gruposRepetidos.map(describir);
    const repetidosBodega = gruposRepetidos.filter(k => esBodega(grupos[k][0][columnaBodega], BODEGA)).map(describir);
    console.log(`[INC118] ${ambiente} - bodega ${BODEGA}: ${repetidosBodega.length ? 'SIN NETEAR ' + repetidosBodega.join(' || ') : 'sin registros repetidos'}`);

    expect(repetidos.join(' || '), `No se están neteando los saldos del producto ${PRODUCTO}: hay registros iguales que solo difieren en el saldo. ${repetidos.join(' || ')}`).toBe('');
}

async function ejecutarPrueba360(page, config) {
    const gridSaldos = page.locator('[data-testid="gridProductosSaldos"], #gridProductosSaldos').filter({ visible: true });
    await ingresarAplicacion(page, config);
    await abrirMaestros360(page, 'Productos', 'productos');
    await buscarEnGrid360(page, 'gridProductos', PRODUCTO);
    await page.waitForTimeout(1500);
    await accionFilaGrid360(page, 'gridProductos', PRODUCTO, 'Editar');
    const pestanaSaldos = page.locator('#Tab_Maestro_Productos_Saldos_link');
    await expect(pestanaSaldos, `El producto ${PRODUCTO} no tiene la pestaña Saldos`).toBeVisible({ timeout: 20000 });
    await pestanaSaldos.click();
    await expect(gridSaldos.first(), 'No se mostró la grid de saldos del producto').toBeAttached({ timeout: 20000 });
    let fallo = null;
    try {
        await validarNeteo(page, gridSaldos.first(), config.pagina);
    } catch (e) {
        fallo = e;
    }
    try {
        await cancelarMaestro360(page, 'Producto');
        await cerrarSesion360(page);
    } catch (e) {
        if (!fallo) {
            throw e;
        }
    }
    if (fallo) {
        throw fallo;
    }
}

test.describe('INC118 Neteo saldos producto - Test Hgi360 Admin', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('INC118 Neteo saldos producto 010203 - Test Hgi360 Admin', async ({ page }) => {
        await ejecutarPrueba360(page, testAdminConfig);
    });
});

test.describe.skip('INC118 Neteo saldos producto - Test Happgi Admin', () => {
    test('INC118 Neteo saldos producto 010203 - Test Happgi Admin', async ({ page }) => {
        await page.goto(testHappgiAdminConfig.pagina);
        // Happgi aún no tiene helper Playwright.
    });
});