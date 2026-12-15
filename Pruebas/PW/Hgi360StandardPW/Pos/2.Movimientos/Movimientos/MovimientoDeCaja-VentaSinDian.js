import { test, expect } from '@playwright/test';
import { ingresarAplicacion, cerrarPestana360, cerrarSesion360 } from '../../../../../../Funciones/HelpersHgi360PW.js';

import {
    abrirPuntoDeVenta360,
    elegirTransaccionPV,
    agregarProductoPV,
    leerTotalPV,
    limpiarTemporalPV,
    prepararTemporalPV,
    registrarPagoEfectivoPV,
    cancelarPagoPV,
    validarNoEliminaConPagosPV,
    eliminarPagosPV,
    eliminarTemporalPV,
    salirPuntoDeVenta360,
    abrirMovimientosDeCaja360,
    asegurarCajaAbierta360,
    leerEstadoCaja360,
    CAJA_PV,
    TX_PV_FILTRO,
    TX_PV,
    PRODUCTO_PV
} from '../../../../../../Funciones/HelpersPos360PW.js';
import { testPosWeb8901Config } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Punto de Venta sin enviar a la DIAN vs. Movimientos de Caja (test.hgi360.com, AutPos, caja 10).
// 1) Lee Efectivo en Caja y las ventas de la caja (si está cerrada, la abre con 1 x 10.000).
// 2) Punto de Venta: agrega 010203 x 1, registra el pago en efectivo por el total y CANCELA el pago
//    (el documento queda temporal, no se finaliza ni se envía a la DIAN).
// 3) Antes de eliminar el temporal: valida en Movimientos de Caja que Efectivo en Caja y las ventas no cambiaron.
// 4) Valida el aviso "no se puede eliminar porque tiene pagos", elimina el pago y luego el temporal.

async function ejecutarPrueba(page, config) {
    await ingresarAplicacion(page, config);

    // 1) Estado inicial de la caja
    await abrirMovimientosDeCaja360(page, CAJA_PV);
    await asegurarCajaAbierta360(page);
    const antes = await leerEstadoCaja360(page);
    await cerrarPestana360(page);

    // 2) Venta con pago cancelado (temporal)
    await abrirPuntoDeVenta360(page, CAJA_PV);
    await elegirTransaccionPV(page, TX_PV_FILTRO, TX_PV);
    await limpiarTemporalPV(page); // quita líneas y pagos que haya dejado otra corrida
    const totalInicial = await leerTotalPV(page);
    const totalDocumento = await agregarProductoPV(page, PRODUCTO_PV, '1');
    expect(totalDocumento, 'El total no aumentó al agregar el producto').toBeGreaterThan(totalInicial);
    const pago = await registrarPagoEfectivoPV(page);
    expect(pago.total, `El total a pagar (${pago.total}) no coincide con el total del documento (${totalDocumento})`).toEqual(totalDocumento);
    expect(pago.cambio, `El cambio debería quedar en 0 y quedó en ${pago.cambio}`).toEqual(0);
    await cancelarPagoPV(page);
    await salirPuntoDeVenta360(page);

    // 3) La venta temporal no debe verse en la caja
    await abrirMovimientosDeCaja360(page, CAJA_PV);
    const despues = await leerEstadoCaja360(page);
    expect(despues.efectivoCaja, `Efectivo en Caja cambió con un documento sin finalizar (${antes.efectivoCaja} -> ${despues.efectivoCaja})`).toEqual(antes.efectivoCaja);
    expect(despues.ventas.length, `Aparecieron ventas nuevas en la caja con un documento sin finalizar (${antes.ventas.length} -> ${despues.ventas.length})`).toEqual(antes.ventas.length);
    await cerrarPestana360(page);

    // 4) Limpieza del temporal
    await abrirPuntoDeVenta360(page, CAJA_PV);
    await elegirTransaccionPV(page, TX_PV_FILTRO, TX_PV);
    // El Total se ve en 0 hasta pulsar Guardar en el encabezado: primero se carga el temporal
    expect(await prepararTemporalPV(page), 'El documento temporal no conservó el total').toEqual(totalDocumento);
    await validarNoEliminaConPagosPV(page);
    await eliminarPagosPV(page);
    await cancelarPagoPV(page);
    await eliminarTemporalPV(page);
    await salirPuntoDeVenta360(page);
    await cerrarSesion360(page);
}

test.describe('Prueba Movimientos de Caja - Venta sin enviar a la DIAN - Test Hgi360 Standard', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPosWeb8901Config.pagina);
    });

    test('Venta temporal no se refleja en Movimientos de Caja - Test Hgi360 Standard', async ({ page }) => {
        await ejecutarPrueba(page, testPosWeb8901Config);
    });
});
