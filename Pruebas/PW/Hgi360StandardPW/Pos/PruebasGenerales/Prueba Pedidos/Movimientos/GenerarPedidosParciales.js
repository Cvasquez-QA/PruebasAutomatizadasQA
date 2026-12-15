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

// Pedidos parciales (test.hgi360.com, AutPos):
// 1) pedido 07 al Consumidor Final: productos 01..05 con cantidades 10, 20, 30, 40, 50
// 2) primera factura 01Pedido: descarga el pedido y factura 1, 2, 3, 4, 5
// 3) segunda factura: al descargar el pedido trae lo pendiente 9, 18, 27, 36, 45
// 4) se borran las facturas y el pedido
// Transacciones: ver GenerarPedidos.js ("12 - PEDIDOS" no existe en la versión React para AutPos).
const TX_PEDIDO = { filtro: '07', texto: '07 - PEDIDOS' };
const TX_FACTURA = { filtro: '01Pedido', texto: '01Pedido - 01 FACTURA DE VENTA ELECTRÓNICA' };
const TERCERO = '222222222222';
const LINEAS = [
    { producto: '01', pedido: 10, factura: 1 },
    { producto: '02', pedido: 20, factura: 2 },
    { producto: '03', pedido: 30, factura: 3 },
    { producto: '04', pedido: 40, factura: 4 },
    { producto: '05', pedido: 50, factura: 5 }
];

async function nuevaFacturaConPedido(page, numeroPedido) {
    await nuevoDocumento360(page, TX_FACTURA.filtro, TX_FACTURA.texto);
    await elegirTerceroDocumento(page, TERCERO);
    const numero = await guardarDocumento360(page);
    await cargarPedidoEnDocumento360(page, numeroPedido);
    const lineas = await esperarLineasDocumento(page, LINEAS.length, 'La factura no descargó las 5 líneas del pedido');
    return { numero, lineas };
}

async function ejecutarPrueba(page, config) {
    await ingresarAplicacion(page, config);

    // Pedido
    await nuevoDocumento360(page, TX_PEDIDO.filtro, TX_PEDIDO.texto);
    await elegirTerceroDocumento(page, TERCERO);
    const numeroPedido = await guardarDocumento360(page);
    for (const linea of LINEAS) {
        await agregarLineaDocumento(page, linea.producto, { cantidad: String(linea.pedido) });
    }
    await guardarDocumento360(page);
    await cerrarPestana360(page);

    // Primera factura: parcial
    const primera = await nuevaFacturaConPedido(page, numeroPedido);
    expect(primera.lineas.map(l => l.num.cantidad), 'La primera factura no trajo las cantidades del pedido').toEqual(LINEAS.map(l => l.pedido));
    for (let i = 0; i < LINEAS.length; i++) {
        await editarCantidadLineaDocumento(page, i, String(LINEAS[i].factura));
    }
    await guardarDocumento360(page);
    await cerrarPestana360(page);

    // Segunda factura: debe traer lo pendiente
    const segunda = await nuevaFacturaConPedido(page, numeroPedido);
    expect(segunda.lineas.map(l => l.num.cantidad), 'La segunda factura no trajo las cantidades pendientes del pedido').toEqual(LINEAS.map(l => l.pedido - l.factura));

    // Limpieza: segunda factura (abierta), primera factura y pedido
    await eliminarDocumentoActual360(page);
    await eliminarDocumentoSiExiste360(page, TX_FACTURA.filtro, TX_FACTURA.texto, primera.numero);
    await eliminarDocumentoSiExiste360(page, TX_PEDIDO.filtro, TX_PEDIDO.texto, numeroPedido);
    await cerrarPestana360(page);
    await cerrarSesion360(page);
}

test.describe('Prueba Pedidos Parciales Happgi Pos - Test Hgi360 Standard', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPosWeb8901Config.pagina);
    });

    test('Prueba Pedidos Parciales - Test Hgi360 Standard', async ({ page }) => {
        await ejecutarPrueba(page, testPosWeb8901Config);
    });
});
