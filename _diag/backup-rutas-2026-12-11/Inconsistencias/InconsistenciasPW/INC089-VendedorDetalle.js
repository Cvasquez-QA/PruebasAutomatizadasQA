import { test, expect } from '@playwright/test';
import { cerrarSesion360, ingresarAplicacion } from '../../Funciones/HelpersHgi360PW.js';
import { eliminarDocumentoActual360, guardarDocumento360, nuevoDocumento360 } from '../../Funciones/HelpersDocumentos360PW.js';
import { testAdminConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';

/** INC089 - TX INC089: la línea de captura del documento tiene el campo Vendedor y recibe el foco. El documento se elimina. */

async function ejecutarPrueba(page, config) {
    await ingresarAplicacion(page, config);
    await nuevoDocumento360(page, 'INC089', /^\s*INC089 -/i);
    await guardarDocumento360(page);
    try {
        const vendedor = page.locator('#txtDocumento_Detalle_Vendedor_cursor_1').filter({ visible: true });
        await expect(vendedor, 'No está el campo Vendedor en el detalle').toBeAttached();
        const tagName = await vendedor.evaluate(el => el.tagName.toLowerCase());
        const campo = tagName === 'input' ? vendedor : vendedor.locator('input.dx-texteditor-input');
        await campo.click();
        await expect(campo, 'El foco no está en el campo Vendedor del detalle').toBeFocused();
    } finally {
        await eliminarDocumentoActual360(page);
    }
    await cerrarSesion360(page);
}

test.describe('Prueba Vendedor Detalle INC089 Admin - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('Prueba Vendedor Detalle INC089 Admin - Test Hgi360', async ({ page }) => {
        await ejecutarPrueba(page, testAdminConfig);
    });
});