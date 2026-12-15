import { test, expect } from '@playwright/test';
import {
    ingresarAplicacion,
    cerrarSesion360
} from '../../../../../../Funciones/HelpersHgi360PW.js';

import {
    abrirPuntoDeVenta360,
    elegirTransaccionPV,
    agregarProductoPV,
    leerTotalPV,
    limpiarTemporalPV,
    registrarPagoEfectivoPV,
    cancelarPagoPV,
    validarNoEliminaConPagosPV,
    eliminarPagosPV,
    eliminarTemporalPV,
    salirPuntoDeVenta360,
    CAJA_PV,
    TX_PV_FILTRO,
    TX_PV,
    PRODUCTO_PV
} from '../../../../../../Funciones/HelpersPos360PW.js';
import { testPosWeb8901Config } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Movimientos > Punto de Venta (test.hgi360.com, AutPos): caja 10, transacción 0101.
// 1) Guarda el encabezado y agrega el producto 010203 x 1 (la línea se habilita al guardar).
// 2) Pago: forma de pago 1 - Efectivo con Valor = total; valida Total a pagar = total del documento,
//    Recibido = total y Cambio = 0.
// 3) Cancela el pago (no se finaliza ni se envía nada a la DIAN).
// 4) Intenta eliminar el temporal y valida el aviso "No se puede eliminar el documento porque tiene pagos".
// 5) Elimina el pago y luego el documento temporal (el total queda en 0).
// Pasos revisados en el navegador el 21-oct-2026 y el 23-oct-2026.

async function ejecutarPrueba(page, config) {
    await ingresarAplicacion(page, config);
    await abrirPuntoDeVenta360(page, CAJA_PV);
    await elegirTransaccionPV(page, TX_PV_FILTRO, TX_PV);

    // El temporal puede traer líneas y pagos de una corrida anterior (23-oct-2026 tenía 2 líneas y un pago
    // de 5.000): se limpia para que el pago por el total no choque con "Ya existe un pago con esta forma de pago".
    await limpiarTemporalPV(page);
    const totalInicial = await leerTotalPV(page);
    const totalDocumento = await agregarProductoPV(page, PRODUCTO_PV, '1');
    expect(totalDocumento, 'El total no aumentó al agregar el producto').toBeGreaterThan(totalInicial);

    // Pago en efectivo por el total
    const pago = await registrarPagoEfectivoPV(page);
    expect(pago.total, `El total a pagar (${pago.total}) no coincide con el total del documento (${totalDocumento})`).toEqual(totalDocumento);
    expect(pago.recibido, `Lo recibido (${pago.recibido}) no es igual al total a pagar (${pago.total})`).toEqual(pago.total);
    expect(pago.cambio, `El cambio debería quedar en 0 y quedó en ${pago.cambio}`).toEqual(0);
    await cancelarPagoPV(page);

    // Con pagos no se puede eliminar el temporal
    await validarNoEliminaConPagosPV(page);

    // Limpieza: primero el pago y luego el documento temporal
    await eliminarPagosPV(page);
    await cancelarPagoPV(page);
    await eliminarTemporalPV(page);

    await salirPuntoDeVenta360(page);
    await cerrarSesion360(page);
}

test.describe('Prueba Punto de Venta testERP Pos - Test Hgi360 Standard', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPosWeb8901Config.pagina);
    });

    test('Prueba CRUD Punto de venta Temporal - Test Hgi360 Standard', async ({ page }) => {
        await ejecutarPrueba(page, testPosWeb8901Config);
    });
});
