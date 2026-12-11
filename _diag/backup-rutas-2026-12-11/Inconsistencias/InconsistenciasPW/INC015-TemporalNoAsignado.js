import { test, expect } from '@playwright/test';
import { testPosWebConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';
import { cerrarSesion360, ingresarAplicacion } from '../../Funciones/HelpersHgi360PW.js';
import { abrirPuntoDeVenta360, elegirTransaccionPV, salirPuntoDeVenta360 } from '../../Funciones/HelpersPos360PW.js';

/**
 * INC15 - En el Punto de Venta, al pedir con la flecha abajo un temporal de otro usuario sale
 * "Documento temporal no esta asignado a este usuario" y el documento vuelve al temporal propio
 * (test.hgi360.com, POS, caja 1014 - Caja Camilo).
 */

test.describe('Inconsistencias Erp Web', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPosWebConfig.pagina);
    });

    test('INC15-TemporalNoAsignado', async ({ page }) => {
        const documentoNew = page.locator('#txtPuntoDeVenta_DocumentoNew .dx-texteditor-input');

        await ingresarAplicacion(page, testPosWebConfig);
        await abrirPuntoDeVenta360(page, '1014 - Caja Camilo');
        await elegirTransaccionPV(page);
        const temporal = (await documentoNew.inputValue()).trim();
        expect(temporal, 'No se cargó el documento temporal').not.toBe('');

        await documentoNew.click();
        await page.keyboard.press('Control+A');
        await page.keyboard.press('Backspace');
        await page.keyboard.press('ArrowDown');
        await page.keyboard.press('ArrowDown');
        await page.keyboard.press('Enter');

        await expect(
            page.locator('.swal2-popup').filter({ visible: true }).filter({ hasText: 'Documento temporal no esta asignado a este usuario' }),
            'No salió el mensaje "Documento temporal no esta asignado a este usuario"'
        ).toBeAttached({ timeout: 10000 });

        await page.locator('button.swal2-confirm').filter({ visible: true }).click();
        await expect(documentoNew, 'El documento no volvió al temporal del usuario').toHaveValue(temporal, { timeout: 10000 });

        await salirPuntoDeVenta360(page);
        await cerrarSesion360(page);
    });
});