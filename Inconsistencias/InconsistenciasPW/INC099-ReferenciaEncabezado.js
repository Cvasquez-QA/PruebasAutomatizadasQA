import { test, expect } from '@playwright/test';
import { cerrarPestana360, cerrarSesion360, ingresarAplicacion, escribir } from '../../Funciones/HelpersHgi360PW.js';
import { nuevoDocumento360 } from '../../Funciones/HelpersDocumentos360PW.js';
import { testAdminConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * INC099 - TX 25: en Ubicación se ven Ref1, Ref2 y Ref3 y Ref3 acepta valores alfanuméricos (sin el aviso
 * "El campo Ref3 no debe contener letras ni caracteres"). No se guarda nada.
 */
const REFERENCIAS = [['Referencia1', 'a102'], ['Referencia2', 'b123'], ['Referencia3', 'c123']];

const campo = (page, nombre) => page.locator(
    `#txtDocumento_${nombre} input.dx-texteditor-input, input#txtDocumento_${nombre}_Index, #txtDocumento_${nombre}_Index input.dx-texteditor-input`
).nth(0);

const avisoRef3 = page => page.locator('.dx-invalid-message, .erp-form-error__text').filter({ visible: true })
    .filter({ hasText: /El campo Ref3 no debe contener letras ni caractere/ });

test.describe('INC099 Referencia Encabezado Admin - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('INC099 Referencia Encabezado', async ({ page }) => {
        await ingresarAplicacion(page, testAdminConfig);
        await nuevoDocumento360(page, '25', '25 - VALIDACION CAMPOS');
        await page.locator('#tabs_documento_Ubicacion').click();
        for (const [nombre, valor] of REFERENCIAS) {
            await expect(campo(page, nombre), `No se muestra el campo ${nombre}`).toBeVisible({ timeout: 10000 });
            await escribir(campo(page, nombre), valor);
            await page.keyboard.press('Tab');
        }
        await page.waitForTimeout(1000);
        await expect(avisoRef3(page), 'El campo Ref3 no debe rechazar valores alfanuméricos').toHaveCount(0);
        await cerrarPestana360(page);
        const confirmar = page.locator('button.swal2-confirm').filter({ visible: true });
        if (await confirmar.count() > 0) {
            await confirmar.first().click({ timeout: 3000 });
        }
        await cerrarSesion360(page);
    });
});