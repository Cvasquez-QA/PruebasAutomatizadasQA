import { test, expect } from '@playwright/test';
import { testPosWebConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';
import { cerrarSesion360, ingresarAplicacion } from '../../Funciones/HelpersHgi360PW.js';
import { abrirPuntoDeVenta360, elegirTransaccionPV, salirPuntoDeVenta360 } from '../../Funciones/HelpersPos360PW.js';

/**
 * INC08 - Encabezado al cambiar de transacción en el Punto de Venta (test.hgi360.com, POS).
 * Al pasar de la 0101 a otra transacción, el encabezado debe cambiar (deja de verse la referencia
 * de compañía "General General").
 */

const TX_SEGUNDA_FILTRO = '0102';
const TX_SEGUNDA = '0102 - Factura de Venta No Electronica';

test.describe('Inconsistencias Erp Web', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPosWebConfig.pagina);
    });

    test('INC08-IndiceEncabezadoTx', async ({ page }) => {
        await ingresarAplicacion(page, testPosWebConfig);
        await abrirPuntoDeVenta360(page);
        await elegirTransaccionPV(page);
        await elegirTransaccionPV(page, TX_SEGUNDA_FILTRO, TX_SEGUNDA);

        await expect(
            page.locator('#PuntoDeVenta_Tercero_RefCia').filter({ visible: true }).filter({ hasText: 'General General' }),
            'No se cambian los encabezados al cambiarse de transacción'
        ).toHaveCount(0, { timeout: 5000 });

        await salirPuntoDeVenta360(page);
        await cerrarSesion360(page);
    });
});