import { test, expect } from '@playwright/test';
import {
    ingresarAplicacion,
    cerrarPestana360,
    cerrarSesion360
} from '../../../../../../../Funciones/HelpersHgi360PW.js';

import {
    nuevoDocumento360,
    elegirTerceroDocumento,
    guardarDocumento360,
    agregarLineaDocumento,
    editarCantidadLineaDocumento,
    esperarLineasDocumento,
    cargarPedidoEnDocumento360,
    eliminarDocumentoActual360,
    eliminarDocumentoSiExiste360
} from '../../../../../../../Funciones/HelpersDocumentos360PW.js';
import { testPosWeb8901Config } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Pedidos (test.hgi360.com, AutPos):
// 1) pedido 07 al Consumidor Final con los productos 01..05; se editan las cantidades de 3 líneas
// 2) factura 01Pedido que descarga el pedido (Descargar pedido > Cargar un solo Pedido) y debe traer
//    las mismas líneas y cantidades
// 3) se borran la factura y el pedido
// En la versión React no existe la transacción "12 - PEDIDOS" para AutPos; se usa "07 - PEDIDOS" y la
// factura "01Pedido", que es la que lista los pedidos del tercero (revisado el 19-oct-2026).
const TX_PEDIDO = { filtro: '07', texto: '07 - PEDIDOS' };
const TX_FACTURA = { filtro: '01Pedido', texto: '01Pedido - 01 FACTURA DE VENTA ELECTRÓNICA' };
const TERCERO = '222222222222';
const LINEAS = [
    { producto: '01', cantidad: '10' },
    { producto: '02', cantidad: '1' },
    { producto: '03', cantidad: '3' },
    { producto: '04', cantidad: '40' },
    { producto: '05', cantidad: '5' }
];
const EDICIONES = [{ indice: 1, cantidad: '20' }, { indice: 2, cantidad: '30' }, { indice: 4, cantidad: '50' }];

async function ejecutarPrueba(page, config) {
    await ingresarAplicacion(page, config);

    // Pedido
    await nuevoDocumento360(page, TX_PEDIDO.filtro, TX_PEDIDO.texto);
    await elegirTerceroDocumento(page, TERCERO);
    const numeroPedido = await guardarDocumento360(page);
    for (const linea of LINEAS) {
        await agregarLineaDocumento(page, linea.producto, { cantidad: linea.cantidad });
    }
    for (const edicion of EDICIONES) {
        await editarCantidadLineaDocumento(page, edicion.indice, edicion.cantidad);
    }
    await guardarDocumento360(page);
    const esperadas = LINEAS.map((l, i) => {
        const edicion = EDICIONES.find(e => e.indice === i);
        return Number(edicion ? edicion.cantidad : l.cantidad);
    });
    const lineasPedido = await esperarLineasDocumento(page, LINEAS.length, 'El pedido no quedó con las 5 líneas');
    expect(lineasPedido.map(l => l.num.cantidad), 'Las cantidades del pedido no quedaron editadas').toEqual(esperadas);
    await cerrarPestana360(page);

    // Factura que descarga el pedido
    await nuevoDocumento360(page, TX_FACTURA.filtro, TX_FACTURA.texto);
    await elegirTerceroDocumento(page, TERCERO);
    await guardarDocumento360(page);
    await cargarPedidoEnDocumento360(page, numeroPedido);
    const lineasFactura = await esperarLineasDocumento(page, LINEAS.length, 'La factura no descargó las 5 líneas del pedido');
    expect(lineasFactura.map(l => l.num.cantidad), 'La factura no trajo las cantidades del pedido').toEqual(esperadas);
    expect(lineasFactura.map(l => l.producto), 'La factura no trajo los productos del pedido').toEqual(LINEAS.map(l => l.producto));
    await guardarDocumento360(page);

    // Limpieza: factura y pedido
    await eliminarDocumentoActual360(page);
    await eliminarDocumentoSiExiste360(page, TX_PEDIDO.filtro, TX_PEDIDO.texto, numeroPedido);
    await cerrarPestana360(page);
    await cerrarSesion360(page);
}

test.describe('Prueba Pedidos Happgi Pos - Test Hgi360 Standard', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPosWeb8901Config.pagina);
    });

    test('Prueba Pedidos - Test Hgi360 Standard', async ({ page }) => {
        await ejecutarPrueba(page, testPosWeb8901Config);
    });
});
