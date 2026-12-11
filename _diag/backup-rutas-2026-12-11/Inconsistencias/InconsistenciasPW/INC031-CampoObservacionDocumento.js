import { test, expect } from '@playwright/test';
import { cerrarPestana360, cerrarSesion360, ingresarAplicacion, escribir } from '../../Funciones/HelpersHgi360PW.js';
import {
    cargarDocumento360,
    eliminarDocumentoActual360,
    guardarDocumento360,
    nuevoDocumento360
} from '../../Funciones/HelpersDocumentos360PW.js';
import { testAdminConfig, testHappgiAdminConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * INC31 - Observaciones del documento (test.hgi360.com, Administrativo > Movimientos > Documentos, TX INC031).
 * Con el tercero 0 - General la observación inicia vacía; al escribirla y guardar queda grabada.
 * El documento se elimina al final. La prueba de Happgi se dejó como estaba (no se migra).
 */

const OBSERVACION = 'Prueba Observacion 1';

test.describe('Prueba campo observacion documento Admin testerp', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('Prueba campo observacion documento testerp Admin', async ({ page }) => {
        const observaciones = page.locator('#txtDocumento_Observaciones .dx-texteditor-input');

        await ingresarAplicacion(page, testAdminConfig);
        await nuevoDocumento360(page, 'INC031', 'INC031');
        const numero = await guardarDocumento360(page);

        try {
            await expect(observaciones, 'La observación no inicia vacía con el tercero 0 - General').toHaveValue('');
            await escribir(observaciones, OBSERVACION);
            await page.locator('#BtnGuardarDocumento_btn').filter({ visible: true }).click();
            await page.waitForTimeout(3000);
            await cargarDocumento360(page, numero);
            await expect(observaciones, 'No se actualizó el campo observación').toHaveValue(OBSERVACION, { timeout: 10000 });
        } finally {
            await eliminarDocumentoActual360(page).catch(() => undefined);
        }
        await expect(page.locator('#txtDocumento .dx-texteditor-input'), `No se eliminó el documento ${numero}`).toHaveValue('');

        await cerrarPestana360(page);
        await cerrarSesion360(page);
    });
});

// Happgi aún no tiene helper Playwright: el bloque original queda omitido.
test.describe.skip('Prueba campo observacion documento Admin testhappgi', () => {
    test('Prueba campo observacion documento testhappgi Admin', async ({ page }) => {
        await page.goto(testHappgiAdminConfig.pagina);
        // Pendiente: migrar con HelpersHappgiPW cuando exista.
    });
});
