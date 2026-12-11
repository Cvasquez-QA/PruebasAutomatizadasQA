import { test, expect } from '@playwright/test';
import { testPosWebConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';
import { cerrarSesion360, ingresarAplicacion } from '../../Funciones/HelpersHgi360PW.js';
import {
    abrirPuntoDeVenta360,
    agregarProductoPV,
    cancelarPagoPV,
    elegirTransaccionPV,
    eliminarPagosPV,
    eliminarTemporalPV,
    leerPagoPV,
    limpiarTemporalPV,
    registrarPagoEfectivoPV,
    salirPuntoDeVenta360
} from '../../Funciones/HelpersPos360PW.js';

/**
 * INC01 - Botón DIAN del Punto de Venta (test.hgi360.com, POS).
 * Con el pago registrado pero el documento sin finalizar, y con el pago incompleto,
 * el botón DIAN no debe quedar habilitado. Al final borra los pagos y el documento temporal.
 */

async function validarDianDeshabilitado(page, mensaje) {
    const btnDian = page.locator('[data-testid="PuntoDeVenta_BtnDian"]').filter({ visible: true });
    await expect(btnDian, 'No se ve el botón DIAN del Punto de Venta').toBeAttached({ timeout: 10000 });
    const clases = await btnDian.getAttribute('class') || '';
    const deshabilitado = await btnDian.getAttribute('aria-disabled') === 'true' || clases.includes('dx-state-disabled');
    expect(deshabilitado, mensaje).toBeTruthy();
}

test.describe('Inconsistencias Erp Web', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPosWebConfig.pagina);
    });

    test('INC01-BotonDian', async ({ page }) => {
        await ingresarAplicacion(page, testPosWebConfig);
        await abrirPuntoDeVenta360(page);
        await elegirTransaccionPV(page);
        await limpiarTemporalPV(page);
        await agregarProductoPV(page, '010203', '1');

        try {
            await registrarPagoEfectivoPV(page);
            await cancelarPagoPV(page);
            await validarDianDeshabilitado(page, 'El botón DIAN está habilitado con el pago registrado pero sin finalizar el documento');

            await eliminarPagosPV(page);
            const { total } = await leerPagoPV(page);
            await registrarPagoEfectivoPV(page, Math.floor(total / 2));
            await cancelarPagoPV(page);
            await validarDianDeshabilitado(page, 'El botón DIAN está habilitado con el documento pagado de forma incompleta');
        } finally {
            await eliminarPagosPV(page).catch(() => undefined);
            await cancelarPagoPV(page).catch(() => undefined);
            await eliminarTemporalPV(page).catch(() => undefined);
        }

        await salirPuntoDeVenta360(page);
        await cerrarSesion360(page);
    });
});