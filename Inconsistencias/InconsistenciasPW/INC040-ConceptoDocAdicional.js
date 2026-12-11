import { test, expect } from '@playwright/test';
import {
    abrirMaestros360,
    accionFilaGrid360,
    buscarEnGrid360,
    cerrarPestana360,
    cerrarSesion360,
    existe,
    ingresarAplicacion
} from '../../Funciones/HelpersHgi360PW.js';
import {
    agregarLineaDocumento,
    enviarDocumentoDian360,
    guardarDocumento360,
    nuevoDocumento360
} from '../../Funciones/HelpersDocumentos360PW.js';
import { testAdminConfig, testPosWebConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * INC040 - La transacción INC040 tiene el parámetro "Concepto doc adicional" (pestaña Documentos) y el documento
 * lo muestra en Ubicación. El documento con 010203 se envía a la DIAN y debe sincronizar.
 * El documento enviado a la DIAN no se puede eliminar: queda en el ambiente.
 */

const exito = /se sincroniz[oó] correctamente a la DIAN/i;

async function ejecutarPrueba(page, config) {
    await ingresarAplicacion(page, config);
    await abrirMaestros360(page, 'Transacciones');
    await buscarEnGrid360(page, 'gridTransacciones', 'INC040');
    await accionFilaGrid360(page, 'gridTransacciones', 'INC040', 'Editar');
    await page.locator('#tabs_documento_Documentos').click({ timeout: 15000 });
    await page.waitForTimeout(1500);
    await expect(page.locator('#TxtTransaccion_Doc_Cpto_Doc_Adicional'), 'No está el parámetro del concepto doc adicional').toBeAttached();
    const cancelar = page.locator('[id^="BtnCancelarTransaccion"]').filter({ visible: true });
    if (await cancelar.count()) {
        await cancelar.nth(0).click();
    }
    await cerrarPestana360(page);

    await nuevoDocumento360(page, 'INC040', 'INC040');
    await page.locator('#tabs_documento_Ubicacion').click();
    await expect(page.locator('#Documento_Cpto_Doc_Adicional .dx-lookup-field'), 'No está visible el parámetro')
        .toBeVisible({ timeout: 10000 });
    await guardarDocumento360(page);
    const capturaProducto = page.locator('#txtDocumento_Detalle_Producto_cursor_1');
    if (!(await capturaProducto.isVisible())) {
        await page.locator('[id^="tabs_documento_"]').filter({ hasText: /Detalle|Documento/i }).nth(0).click();
        await page.waitForTimeout(1000);
    }
    await agregarLineaDocumento(page, '010203', { cantidad: '1' });
    await page.locator('#BtnGuardarDocumento_btn').filter({ visible: true }).click();
    await page.waitForTimeout(2000);

    const mensaje = await enviarDocumentoDian360(page);
    const enPantalla = await page.locator('body').filter({ hasText: exito }).count();
    expect(exito.test(mensaje) || enPantalla > 0,
        `No se mostró el mensaje de confirmación de enviado a la DIAN. Mensaje: ${mensaje.replace(/\s+/g, ' ') || 'ninguno'}`).toBeTruthy();
    const confirmar = page.locator('button.swal2-confirm').filter({ visible: true });
    if (await existe(confirmar, 1000)) {
        await confirmar.click();
    }
    await cerrarSesion360(page);
}

test.describe('Prueba INC040 Admin - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('Prueba INC040 Concepto Doc Adicional Admin - Test Hgi360', async ({ page }) => {
        await ejecutarPrueba(page, testAdminConfig);
    });
});

test.describe('Prueba INC040 POS - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPosWebConfig.pagina);
    });

    test('Prueba INC040 Concepto Doc Adicional POS - Test Hgi360', async ({ page }) => {
        await ejecutarPrueba(page, testPosWebConfig);
    });
});