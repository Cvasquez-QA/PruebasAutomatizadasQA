import { test, expect } from '@playwright/test';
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
 * INC16 - Una transacción que bloquea productos sin kardex (0101NoKdx) debe dejar vender el producto
 * 1014 "Producto Sin Kardex" en el Punto de Venta (test.hgi360.com, POS). El temporal se elimina al final.
 */

const TX_SIN_KARDEX = '0101NoKdx - PRUEBA FACTURA PUNTO DE VENTA';

test.describe('Inconsistencias Erp Web', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPosWebConfig.pagina);
    });

    test('INC16-TxBloqueoProductoSinKardex.js', async ({ page }) => {
        await ingresarAplicacion(page, testPosWebConfig);
        await abrirPuntoDeVenta360(page);
        await elegirTransaccionPV(page, 'NoKdx', TX_SIN_KARDEX);
        await limpiarTemporalPV(page);

        try {
            await agregarProductoPV(page, '1014', '1');
            await expect(page.locator('#PuntoDeVenta_GridProductos td').filter({ hasText: 'Producto Sin Kardex' }),
                'No quedó la línea del "Producto Sin Kardex"').toBeAttached({ timeout: 10000 });
        } finally {
            await eliminarTemporalPV(page).catch(() => undefined);
        }

        await salirPuntoDeVenta360(page);
        await cerrarSesion360(page);
    });
});