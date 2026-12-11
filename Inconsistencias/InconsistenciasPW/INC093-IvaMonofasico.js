import { test, expect } from '@playwright/test';
import {
    abrirMaestros360,
    accionFilaGrid360,
    buscarEnGrid360,
    cerrarPestana360,
    cerrarSesion360,
    desmarcarCheckboxSiEsta,
    editarTransaccion360,
    guardarMaestro360,
    ingresarAplicacion,
    marcarCheckboxSiNoEsta
} from '../../Funciones/HelpersHgi360PW.js';
import {
    agregarLineaDocumento,
    asegurarDependenciaDocumento360,
    eliminarDocumentoActual360,
    elegirTerceroDocumento,
    guardarDocumento360,
    leerTotalesDocumento,
    nuevoDocumento360,
    numeroDesdeTexto
} from '../../Funciones/HelpersDocumentos360PW.js';
import {
    abrirPuntoDeVenta360,
    agregarProductoPV,
    elegirTransaccionPV,
    eliminarTemporalPV,
    limpiarTemporalPV,
    salirPuntoDeVenta360
} from '../../Funciones/HelpersPos360PW.js';
import { testAdminConfig, testPosWebConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';

const PRODUCTO = '010204';
const TARIFA_IVA = 10;
const PRECIO = 10000;
const IVA_INCLUIDO = Math.round((PRECIO - PRECIO / (1 + TARIFA_IVA / 100)) * 100) / 100;
const CHECK_TX = '#TxtTransaccion_Tribu_Iva_Monofasico';

const casi = (a, b) => Math.abs(a - b) <= 0.02;

async function exigir(page, selector, descripcion) {
    await expect(page.locator(selector), `No está el campo ${descripcion} (${selector})`).toBeAttached({ timeout: 10000 });
}

async function marcaTransaccion(page, codigo, marcar) {
    await editarTransaccion360(page, codigo, 'Documentos');
    await exigir(page, CHECK_TX, `IVA monofásico de la transacción ${codigo}`);
    if (marcar) {
        await marcarCheckboxSiNoEsta(page, CHECK_TX);
    } else {
        await desmarcarCheckboxSiEsta(page, CHECK_TX);
    }
    await guardarMaestro360(page, 'Transaccion');
    await cerrarPestana360(page);
}

async function marcarProducto(page) {
    await abrirMaestros360(page, 'Productos', 'productos');
    await buscarEnGrid360(page, 'gridProductos', PRODUCTO);
    await page.waitForTimeout(2000);
    await accionFilaGrid360(page, 'gridProductos', PRODUCTO, 'Editar');
    await exigir(page, '#txtMaestroProductos_IvaMonofasico', 'IVA monofásico del producto');
    await marcarCheckboxSiNoEsta(page, '#txtMaestroProductos_IvaMonofasico');
    await guardarMaestro360(page, 'Producto');
    await cerrarPestana360(page);
}

async function totalesDeDocumento(page, filtro, texto, { tercero = null, dependencia = false } = {}) {
    await nuevoDocumento360(page, filtro, texto);
    if (tercero) {
        await elegirTerceroDocumento(page, tercero);
    }
    if (dependencia) {
        await asegurarDependenciaDocumento360(page);
    }
    await guardarDocumento360(page);
    try {
        await agregarLineaDocumento(page, PRODUCTO, { cantidad: 1 });
        await page.waitForTimeout(3000);
        const totales = await leerTotalesDocumento(page);
        console.log(`[INC093] ${filtro}: ${JSON.stringify(totales)}`);
        return totales;
    } finally {
        await eliminarDocumentoActual360(page);
        await cerrarPestana360(page);
    }
}

async function leerLineaPVCliente(page, producto) {
    return page.evaluate(productoCodigo => {
        const visible = e => !!(e && e.getClientRects().length);
        const texto = e => ((e && e.innerText) || '').replace(/\s+/g, ' ').trim();
        const grids = Array.from(document.querySelectorAll('.dx-datagrid')).filter(visible);
        for (const grid of grids) {
            const filas = Array.from(grid.querySelectorAll('tr.dx-data-row')).filter(fila =>
                Array.from(fila.cells).some(td => texto(td).toUpperCase() === productoCodigo.toUpperCase()));
            if (!filas.length) {
                continue;
            }
            let contenedor = grid;
            while (contenedor && !contenedor.querySelector('.dx-header-row')) {
                contenedor = contenedor.parentElement;
            }
            const encabezados = {};
            if (contenedor) {
                Array.from(contenedor.querySelector('.dx-header-row').cells).forEach((td, i) => {
                    encabezados[td.getAttribute('aria-colindex') || String(i + 1)] = texto(td).toLowerCase();
                });
            }
            const datos = {};
            Array.from(filas[0].cells).forEach((td, i) => {
                const nombre = encabezados[td.getAttribute('aria-colindex') || String(i + 1)];
                if (nombre) {
                    datos[nombre] = texto(td);
                }
            });
            return datos;
        }
        return null;
    }, producto);
}

async function lineaPV(page, transaccion) {
    const datos = await leerLineaPVCliente(page, PRODUCTO);
    expect(datos, `No se encontró la línea del producto ${PRODUCTO} en el Punto de Venta (${transaccion})`).toBeTruthy();
    console.log(`[INC093] POS ${transaccion}: ${JSON.stringify(datos)}`);
    return {
        iva: numeroDesdeTexto(datos.iva),
        valor: numeroDesdeTexto(datos.valor),
        total: numeroDesdeTexto(datos.total)
    };
}

async function ventaPV(page, filtro, texto) {
    await elegirTransaccionPV(page, filtro, texto);
    await limpiarTemporalPV(page);
    const total = await agregarProductoPV(page, PRODUCTO, '1');
    await page.waitForTimeout(2000);
    try {
        return { ...(await lineaPV(page, filtro)), totalDocumento: total };
    } finally {
        await eliminarTemporalPV(page);
    }
}

test.describe('INC093 Iva Monofasico Admin - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('INC093 Iva Monofasico Admin - Test Hgi360', async ({ page }) => {
        await ingresarAplicacion(page, testAdminConfig);
        await marcarProducto(page);
        await marcaTransaccion(page, '0101Doc', true);
        await marcaTransaccion(page, '05QA', false);

        const compra = await totalesDeDocumento(page, '05QA', /^\s*05QA -/i, { tercero: '811021438' });
        const venta = await totalesDeDocumento(page, '0101Doc', /^\s*0101Doc -/i, { tercero: '811021438', dependencia: true });

        expect(compra.iva, `La compra (05QA, sin Iva Monofásico) no debe traer IVA y trajo ${compra.iva}`).toEqual(0);
        expect(casi(venta.iva, IVA_INCLUIDO),
            `La venta (0101Doc, con Iva Monofásico) debe traer el IVA incluido en el precio (${IVA_INCLUIDO}) y trajo ${venta.iva}`)
            .toBeTruthy();
        expect(casi(venta.total, PRECIO),
            `Con IVA monofásico el total debe seguir siendo el precio (${PRECIO}) y quedó en ${venta.total}`)
            .toBeTruthy();
        expect(casi(venta.subtotal + venta.iva, venta.total),
            `Subtotal (${venta.subtotal}) + IVA (${venta.iva}) debe ser igual al total (${venta.total})`)
            .toBeTruthy();
        await cerrarSesion360(page);
    });
});

test.describe('INC093 Iva Monofasico Pos - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPosWebConfig.pagina);
    });

    test('INC093 Iva Monofasico Punto de Venta - Test Hgi360', async ({ page }) => {
        await ingresarAplicacion(page, testPosWebConfig);
        await marcaTransaccion(page, '0101', true);
        await marcaTransaccion(page, '0101.2', false);
        const lineas = {};
        let fallo = null;
        try {
            await abrirPuntoDeVenta360(page);
            try {
                lineas['0101'] = await ventaPV(page, '0101', '0101 - PRUEBA FACTURA PV');
                lineas['0101.2'] = await ventaPV(page, '0101.2', '0101.2 - PRUEBA FACTURA PV');
            } finally {
                await salirPuntoDeVenta360(page);
            }
        } catch (e) {
            fallo = e;
        }
        try {
            await marcaTransaccion(page, '0101', false);
        } catch (e) {
            if (!fallo) {
                fallo = e;
            }
        }
        if (fallo) {
            throw fallo;
        }
        const con = lineas['0101'];
        const sin = lineas['0101.2'];
        expect(casi(con.iva, IVA_INCLUIDO),
            `La 0101 (con Iva Monofásico) debe traer el IVA incluido en el precio (${IVA_INCLUIDO}) y trajo ${con.iva}`)
            .toBeTruthy();
        expect(sin.iva, `La 0101.2 (sin Iva Monofásico) no debe traer IVA y trajo ${sin.iva}`).toEqual(0);
        expect(casi(con.total, PRECIO), `Con IVA monofásico el total de la línea debe seguir siendo ${PRECIO} y quedó en ${con.total}`)
            .toBeTruthy();
        expect(casi(sin.total, PRECIO), `Sin IVA monofásico el total de la línea debe ser ${PRECIO} y quedó en ${sin.total}`)
            .toBeTruthy();
        await cerrarSesion360(page);
    });
});