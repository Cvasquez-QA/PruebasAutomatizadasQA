import { test, expect } from '@playwright/test';
import { ingresarAplicacion, cerrarPestana360, cerrarSesion360 } from '../../../../../../Funciones/HelpersHgi360PW.js';

import {
    abrirMovimientosDeCaja360,
    actualizarMovimientosDeCaja360,
    cajaEstaAbierta360,
    cerrarCaja360,
    abrirCaja360,
    retiroParcialCaja360,
    leerEstadoCaja360,
    leerSesionesCaja360,
    CAJA_PV,
    CODIGO_CAJA_PV
} from '../../../../../../Funciones/HelpersPos360PW.js';
import { numeroDesdeTexto as numero } from '../../../../../../Funciones/HelpersDocumentos360PW.js';
import { testPosWeb8901Config } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Movimientos > Movimientos de Caja (test.hgi360.com, AutPos), caja 10 - Caja Automatizacion.
// 1) Si la caja está abierta, la cierra (contando el total en caja en efectivo).
// 2) Abre la caja con Efectivo, cantidad 1, valor unitario 10.000. La app abre el documento en otra
//    pestaña: se vuelve a la página y se pulsa Actualizar.
// 3) Valida en la grid inferior la fecha de apertura (hoy) y el usuario de apertura, y que la Base Inicial
//    incluya la apertura. No se fija la base: la app suma a la apertura lo contado en el cierre anterior.
// 4) Retiro parcial de 2.000 en efectivo: Efectivo en Caja debe quedar en (Efectivo antes del retiro - 2.000)
//    y la columna Retiros de la grid debe subir 2.000.
// 5) Cierra la caja y valida en la grid la fecha y el usuario de cierre.
// Pasos revisados en el navegador el 21-oct-2026.

const BASE = 10000; // valor de apertura (no es el valor esperado de la base)
const RETIRO = 2000;

const hoy = () => {
    const d = new Date();
    const dos = n => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${dos(d.getMonth() + 1)}-${dos(d.getDate())}`;
};

/** Fila de la grid de sesiones de la caja (la abierta si cerrada=false; la de la apertura indicada si se pasa). */
async function filaSesion(page, { fechaApertura = null } = {}) {
    const filas = (await leerSesionesCaja360(page)).filter(f => String(f.caja || '').trim() === CODIGO_CAJA_PV);
    const fila = fechaApertura
        ? filas.find(f => f['fecha de apertura'] === fechaApertura)
        : filas.find(f => !f['fecha de cierre']);
    expect(fila, `No se encontró la sesión de la caja ${CODIGO_CAJA_PV} en la grid de movimientos`).toBeTruthy();
    return fila;
}

async function ejecutarPrueba(page, config) {
    const usuario = config.usuario;
    await ingresarAplicacion(page, config);
    await abrirMovimientosDeCaja360(page, CAJA_PV);

    // 1) Dejar la caja cerrada
    if (await cajaEstaAbierta360(page)) {
        await cerrarCaja360(page);
        await actualizarMovimientosDeCaja360(page);
    }
    expect(await cajaEstaAbierta360(page), 'La caja sigue abierta después de cerrarla').toBeFalsy();

    // 2) Apertura con 1 x 10.000 en efectivo
    await abrirCaja360(page, { cantidad: 1, valor: BASE });
    await actualizarMovimientosDeCaja360(page);
    expect(await cajaEstaAbierta360(page), 'La caja no quedó abierta').toBeTruthy();

    // 3) Grid: fecha y usuario de apertura
    const abierta = await filaSesion(page);
    expect(abierta['fecha de apertura'], `La fecha de apertura (${abierta['fecha de apertura']}) no es la de hoy`).toContain(hoy());
    expect(abierta['usuario de apertura'], `El usuario de apertura (${abierta['usuario de apertura']}) no es ${usuario}`).toEqual(usuario);
    expect(abierta['fecha de cierre'], 'La sesión abierta ya tiene fecha de cierre').toEqual('');
    const estadoApertura = await leerEstadoCaja360(page);
    expect(estadoApertura.base, `La Base Inicial (${estadoApertura.base}) no incluye la apertura de ${BASE}`).toBeGreaterThanOrEqual(BASE);
    expect(estadoApertura.efectivoCaja, `Recién abierta, Efectivo en Caja (${estadoApertura.efectivoCaja}) debería ser igual a la Base Inicial (${estadoApertura.base})`).toEqual(estadoApertura.base);

    // 4) Retiro parcial de 2.000 en efectivo (valores relativos al estado antes del retiro)
    const efectivoAntes = estadoApertura.efectivoCaja;
    const retirosAntes = numero(abierta.retiros);
    await retiroParcialCaja360(page, { cantidad: 1, valor: RETIRO });
    await actualizarMovimientosDeCaja360(page);
    const estadoRetiro = await leerEstadoCaja360(page);
    const conRetiro = await filaSesion(page, { fechaApertura: abierta['fecha de apertura'] });
    expect(estadoRetiro.efectivoCaja, `Después del retiro de ${RETIRO}, Efectivo en Caja debería ser ${efectivoAntes - RETIRO} y es ${estadoRetiro.efectivoCaja}`).toEqual(efectivoAntes - RETIRO);
    expect(numero(conRetiro.retiros), `La columna Retiros de la grid debería ser ${retirosAntes + RETIRO} y es ${conRetiro.retiros}`).toEqual(retirosAntes + RETIRO);

    // 5) Cierre y validación en la grid
    await cerrarCaja360(page);
    await actualizarMovimientosDeCaja360(page);
    expect(await cajaEstaAbierta360(page), 'La caja no quedó cerrada').toBeFalsy();
    const cerrada = await filaSesion(page, { fechaApertura: abierta['fecha de apertura'] });
    expect(cerrada['fecha de cierre'], `La fecha de cierre (${cerrada['fecha de cierre']}) no es la de hoy`).toContain(hoy());
    expect(cerrada['usuario de cierre'], `El usuario de cierre (${cerrada['usuario de cierre']}) no es ${usuario}`).toEqual(usuario);
    expect(cerrada['usuario de apertura'], 'Cambió el usuario de apertura después del cierre').toEqual(usuario);

    await cerrarPestana360(page);
    await cerrarSesion360(page);
}

test.describe('Prueba Movimientos de Caja - Apertura, retiro y cierre - Test Hgi360 Standard', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPosWeb8901Config.pagina);
    });

    test('Abrir, retiro parcial y cerrar caja - Test Hgi360 Standard', async ({ page }) => {
        await ejecutarPrueba(page, testPosWeb8901Config);
    });
});
