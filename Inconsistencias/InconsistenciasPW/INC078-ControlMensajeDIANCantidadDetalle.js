import { test, expect } from '@playwright/test';
import { cerrarSesion360, escribir, existe, ingresarAplicacion } from '../../Funciones/HelpersHgi360PW.js';
import {
    eliminarDocumentoActual360,
    enviarDocumentoDian360,
    esperarLineasDocumento,
    escribirProductoDocumento,
    guardarDocumento360,
    nuevoDocumento360
} from '../../Funciones/HelpersDocumentos360PW.js';
import { testAdminConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * INC078 - TX 0101 (Admin): sin dependencia Guardar avisa "Debe seleccionar la dependencia". Con una línea en
 * cantidad 0, el envío a la DIAN debe avisar que el detalle "no puede tener cantidad cero". El documento se elimina.
 */

const avisoDependencia = page => page.locator('.erp-form-error__text, .dx-validationsummary-item, .erp-toast, .swal2-popup')
    .filter({ visible: true }).filter({ hasText: /Debe seleccionar la dependencia/i });
const confirmar = page => page.locator('button.swal2-confirm').filter({ visible: true });
const cantidad = page => page.locator('#txtDocumento_Detalle_Cantidad_cursor_1');

async function ejecutarPrueba(page, config) {
    await ingresarAplicacion(page, config);
    await nuevoDocumento360(page, '0101', /^\s*0101 -/);
    await page.locator('#BtnGuardarDocumento_btn').filter({ visible: true }).click();
    await expect(avisoDependencia(page), 'No muestra el mensaje de seleccionar la dependencia').toBeAttached({ timeout: 10000 });
    if (await existe(confirmar(page), 3000)) {
        await confirmar(page).click();
    }
    await page.locator('#Documento_Dependencia .dx-lookup-field').click();
    const opciones = page.locator('.dx-overlay-content').filter({ visible: true }).locator('.dx-list-item');
    await expect(opciones.first(), 'La lista de dependencias está vacía').toBeAttached({ timeout: 10000 });
    await opciones.first().click();
    await guardarDocumento360(page);

    let mensaje = '';
    try {
        await escribirProductoDocumento(page, '010203');
        await cantidad(page).click();
        await page.keyboard.press('Control+A');
        await page.keyboard.press('Backspace');
        await escribir(cantidad(page), '0');
        await page.locator('#txtDocumento_Detalle_Boton_1 .dx-icon-save').click();
        await page.waitForTimeout(1500);
        const avisoLinea = page.locator('.swal2-popup, .erp-toast[data-type="error"], .erp-toast[data-type="warning"]').filter({ visible: true });
        if (await existe(avisoLinea.first(), 3000)) {
            mensaje = (await avisoLinea.first().innerText()).replace(/\s+/g, ' ').trim();
            if (await existe(confirmar(page), 3000)) {
                await confirmar(page).click();
            }
        } else {
            await esperarLineasDocumento(page, 1, 'No se grabó la línea en cantidad 0');
            mensaje = (await enviarDocumentoDian360(page)).replace(/\s+/g, ' ').trim();
        }
    } finally {
        if (await existe(confirmar(page), 3000)) {
            await confirmar(page).click();
        }
        await eliminarDocumentoActual360(page);
    }
    expect(mensaje).toMatch(/no puede tener cantidad cero/i);
    await cerrarSesion360(page);
}

test.describe('Prueba INC078 Admin - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('Prueba INC078 Admin - Test Hgi360', async ({ page }) => {
        await ejecutarPrueba(page, testAdminConfig);
    });
});