import { test } from '@playwright/test';
import { testPosWebConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';
import { cerrarSesion360, ingresarAplicacion } from '../../Funciones/HelpersHgi360PW.js';
import {
    abrirPuntoDeVenta360,
    agregarProductoPV,
    elegirTransaccionPV,
    eliminarTemporalPV,
    limpiarTemporalPV,
    salirPuntoDeVenta360
} from '../../Funciones/HelpersPos360PW.js';

/**
 * INC05 - Guardar temporal del Punto de Venta (test.hgi360.com, POS).
 * Después de guardar el encabezado del temporal se debe poder grabar una línea de producto.
 * Al final elimina el documento temporal.
 */

test.describe('Inconsistencias Erp Web', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPosWebConfig.pagina);
    });

    test('INC05-GuardarTemporal', async ({ page }) => {
        await ingresarAplicacion(page, testPosWebConfig);
        await abrirPuntoDeVenta360(page);
        await elegirTransaccionPV(page);
        await limpiarTemporalPV(page);

        try {
            await agregarProductoPV(page, '010203', '1');
        } finally {
            await eliminarTemporalPV(page).catch(() => undefined);
        }

        await salirPuntoDeVenta360(page);
        await cerrarSesion360(page);
    });
});