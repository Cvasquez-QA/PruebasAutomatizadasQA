import { test, expect } from '@playwright/test';
import { testPosWebConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';
import { cerrarSesion360, ingresarAplicacion } from '../../Funciones/HelpersHgi360PW.js';
import { abrirPuntoDeVenta360, salirPuntoDeVenta360 } from '../../Funciones/HelpersPos360PW.js';

/**
 * INC04 - Transacción nueva en el Punto de Venta (test.hgi360.com, POS).
 * Con el documento en blanco, Nuevo + Guardar debe mostrar las observaciones del documento.
 */

test.describe('Inconsistencias Erp Web', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPosWebConfig.pagina);
    });

    test('INC04-TxNueva', async ({ page }) => {
        const btnGuardar = page.locator('#PuntoDeVenta_BtnGuardarDocumento').filter({ visible: true });

        await ingresarAplicacion(page, testPosWebConfig);
        await abrirPuntoDeVenta360(page);

        if (await btnGuardar.getAttribute('aria-disabled')) {
            await expect(btnGuardar, 'El botón GUARDAR está deshabilitado con el documento en blanco')
                .toHaveAttribute('aria-disabled', 'false');
        }
        await page.locator('#PuntoDeVenta_BtnNuevoDocumento').filter({ visible: true }).click();
        await btnGuardar.click();
        const modal = page.locator('.dx-overlay-content, .modal').filter({ visible: true })
            .filter({ hasText: 'Observaciones del Documento' });
        await expect(modal, 'No salió el mensaje emergente con las observaciones del documento')
            .toBeAttached({ timeout: 10000 });
        await page.keyboard.press('Escape');

        await salirPuntoDeVenta360(page);
        await cerrarSesion360(page);
    });
});
