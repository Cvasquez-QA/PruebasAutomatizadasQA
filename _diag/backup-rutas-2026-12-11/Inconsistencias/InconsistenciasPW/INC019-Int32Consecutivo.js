import { test, expect } from '@playwright/test';
import { cerrarPestana360, cerrarSesion360, ingresarAplicacion, escribir } from '../../Funciones/HelpersHgi360PW.js';
import { nuevoDocumento360 } from '../../Funciones/HelpersDocumentos360PW.js';
import { abrirPuntoDeVenta360, elegirTransaccionPV, salirPuntoDeVenta360 } from '../../Funciones/HelpersPos360PW.js';
import { testHappgiPosConfig, testPosWebConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * INC19 - Consecutivo mayor que int32 (2147483648): Documentos (TX 25) y Punto de Venta deben mostrar
 * "El número de documento supera el valor permitido". No guarda nada.
 * test.hgi360.com usa el ERP React; la prueba de Happgi se dejó como estaba (no se migra).
 */

const MENSAJE = 'El número de documento supera el valor permitido';
const NUMERO = '2147483648';
const mensajeVisible = page => page.locator('.erp-toast, .swal2-popup').filter({ visible: true }).filter({ hasText: MENSAJE });

test.describe('Prueba int32 testERP', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPosWebConfig.pagina);
    });

    test('Prueba Consecutivo int32 CRUD', async ({ page }) => {
        await ingresarAplicacion(page, testPosWebConfig);
        await nuevoDocumento360(page, '25', '25 - VALIDACION CAMPOS');
        await escribir(page.locator('#txtDocumento .dx-texteditor-input'), NUMERO);
        await page.keyboard.press('Enter');
        await expect(mensajeVisible(page), `Documentos no mostró "${MENSAJE}"`).toBeAttached({ timeout: 10000 });
        await cerrarPestana360(page);

        await abrirPuntoDeVenta360(page);
        await elegirTransaccionPV(page);
        await escribir(page.locator('#txtPuntoDeVenta_DocumentoNew .dx-texteditor-input'), NUMERO);
        await page.keyboard.press('Enter');
        await expect(mensajeVisible(page), `El Punto de Venta no mostró "${MENSAJE}"`).toBeAttached({ timeout: 10000 });
        await page.locator('button.swal2-confirm').filter({ visible: true }).click();
        await salirPuntoDeVenta360(page);
        await cerrarSesion360(page);
    });
});

test.describe.skip('Prueba int32 testhappgi', () => {
    test('Prueba Consecutivo int32 testhappgi', async ({ page }) => {
        await page.goto(testHappgiPosConfig.pagina);
        // Pendiente: migrar con HelpersHappgiPW cuando exista.
    });
});