import { test, expect } from '@playwright/test';
import { ingresarAplicacion, cerrarPestana360, cerrarSesion360 } from '../../../../../../Funciones/HelpersHgi360PW.js';

import {
    venderEnPuntoDeVenta360,
    abrirMovimientosDeCaja360,
    asegurarCajaAbierta360,
    leerEstadoCaja360,
    CAJA_PV
} from '../../../../../../Funciones/HelpersPos360PW.js';
import { testPosWeb8901Config } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Punto de Venta enviado a la DIAN vs. Movimientos de Caja (test.hgi360.com, AutPos, caja 10).
// ATENCIÓN: esta prueba FINALIZA la factura (0101 - PRUEBA FACTURA PV) y se envía a la DIAN.
// 1) Lee Efectivo en Caja y las ventas de la caja (si está cerrada, la abre con 1 x 10.000).
// 2) Punto de Venta: 010203 x 1, pago en efectivo por el total y finaliza sin imprimir.
// 3) Valida en Movimientos de Caja que Efectivo en Caja subió en el valor de la venta y que
//    la pestaña Ventas tiene un documento nuevo por ese valor.

async function ejecutarPrueba(page, config) {
    await ingresarAplicacion(page, config);

    await abrirMovimientosDeCaja360(page, CAJA_PV);
    await asegurarCajaAbierta360(page);
    const antes = await leerEstadoCaja360(page);
    await cerrarPestana360(page);

    const valorVenta = await venderEnPuntoDeVenta360(page);
    expect(valorVenta, 'La venta quedó en 0').toBeGreaterThan(0);

    await abrirMovimientosDeCaja360(page, CAJA_PV);
    const despues = await leerEstadoCaja360(page);
    const nuevas = despues.ventas.filter(v => !antes.ventas.some(a => a.transaccion === v.transaccion && a.documento === v.documento));
    expect(despues.efectivoCaja, `Efectivo en Caja debería ser ${antes.efectivoCaja} + ${valorVenta} y es ${despues.efectivoCaja}`).toEqual(antes.efectivoCaja + valorVenta);
    expect(nuevas.length, `Se esperaba 1 venta nueva en la caja y hay ${nuevas.length}`).toEqual(1);
    expect(nuevas[0] && nuevas[0].valor, 'El valor de la venta en la caja no coincide con el documento').toEqual(valorVenta);

    await cerrarPestana360(page);
    await cerrarSesion360(page);
}

test.describe('Prueba Movimientos de Caja - Venta enviada a la DIAN - Test Hgi360 Standard', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPosWeb8901Config.pagina);
    });

    test('Venta finalizada se refleja en Movimientos de Caja - Test Hgi360 Standard', async ({ page }) => {
        await ejecutarPrueba(page, testPosWeb8901Config);
    });
});
