import { test, expect } from '@playwright/test';
import {
    abrirMaestros360,
    cerrarPestana360,
    cerrarSesion360,
    ingresarAplicacion,
    selectorOpcion
} from '../../Funciones/HelpersHgi360PW.js';
import { testAdminConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';

test.describe('INC098 Impresion Tipo Documento testAdmin HGI360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('INC098 Impresion Tipo Documento', async ({ page }) => {
        await ingresarAplicacion(page, testAdminConfig);
        await abrirMaestros360(page, 'Transacciones');
        const editar = page.locator('[data-testid="gridTransacciones"], #gridTransacciones')
            .filter({ visible: true })
            .locator('[aria-label="Editar"]');
        await editar.first().click({ timeout: 30000 });
        await expect(page.locator('#txtTransaccion_Tipo .dx-lookup-field'), 'No abrió la edición de la transacción')
            .toBeVisible({ timeout: 15000 });
        await page.waitForTimeout(1500);
        await page.locator('#txtTransaccion_Tipo .dx-lookup-field').click();
        await selectorOpcion(page, 'Documentos').click();
        await expect(page.locator('#Transaccion_Seccion_OpcionImpresion label').filter({ hasText: 'Opciones de impresión' }),
            'No se encontró la sección de opciones de impresión').toBeVisible();
        await expect(page.locator('#Transaccion_IntOpcionImpresion div').filter({ hasText: 'Impresión directa' }).nth(2),
            'No se encontró la opción de impresión directa').toBeVisible();
        await expect(page.locator('#Transaccion_IntOpcionImpresion div').filter({ hasText: 'Nueva pestaña' }).nth(2),
            'No se encontró la opción de nueva pestaña').toBeVisible();

        await page.locator('#txtTransaccion_Tipo .dx-lookup-field').click();
        await selectorOpcion(page, 'Pagos').click();
        await page.waitForTimeout(1500);
        await expect(page.locator('#Transaccion_Seccion_OpcionImpresion label').filter({ hasText: 'Opciones de impresión' }),
            'Se encontró la sección de opciones de impresión').toBeHidden();
        await expect(page.locator('#Transaccion_IntOpcionImpresion div').filter({ hasText: 'Impresión directa' }).nth(2),
            'Se encontró la opción de impresión directa').toBeHidden();
        await expect(page.locator('#Transaccion_IntOpcionImpresion div').filter({ hasText: 'Nueva pestaña' }).nth(2),
            'Se encontró la opción de nueva pestaña').toBeHidden();

        await page.locator('#txtTransaccion_Tipo .dx-lookup-field').click();
        await selectorOpcion(page, 'Causaciones').click();
        await page.waitForTimeout(1500);
        await expect(page.locator('#Transaccion_Seccion_OpcionImpresion label').filter({ hasText: 'Opciones de impresión' }),
            'Se encontró la sección de opciones de impresión').toBeHidden();
        await expect(page.locator('#Transaccion_IntOpcionImpresion div').filter({ hasText: 'Impresión directa' }).nth(2),
            'Se encontró la opción de impresión directa').toBeHidden();
        await expect(page.locator('#Transaccion_IntOpcionImpresion div').filter({ hasText: 'Nueva pestaña' }).nth(2),
            'Se encontró la opción de nueva pestaña').toBeHidden();

        const cancelar = page.locator('[id^="BtnCancelarTransaccion"]').filter({ visible: true });
        if (await cancelar.count() > 0) {
            await cancelar.first().click();
        }
        const confirmar = page.locator('button.swal2-confirm').filter({ visible: true });
        if (await confirmar.count() > 0) {
            await confirmar.first().click({ timeout: 3000 });
        }
        await cerrarPestana360(page);
        await cerrarSesion360(page);
    });
});