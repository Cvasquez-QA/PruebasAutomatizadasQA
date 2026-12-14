import {
    test,
    expect,
    ingresarAplicacion,
    cerrarSesion,
    abrirMaestros,
    cerrarPestana,
    escribir
} from '../../../../../../Funciones/HelpersHappgiPW.js';
import { testHappgiLiteContableConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Maestros > Terceros. Antes este archivo era una copia de Actividades Económicas; se reescribió el 14-dic-2026
 * con el formulario real revisado en vivo en Plus (8902) y confirmado en el menú de Lite 8901 con AutContable el 14-dic-2026.
 * Valida que el grid cargue, los obligatorios (Identificación, Primer Apellido, Primer Nombre), las pestañas,
 * el aviso de identificación repetida, el dígito de verificación (900900901 -> 8) y el nombre armado. No guarda:
 * el grid de terceros no permite filtrar/eliminar mientras muestre "System.Web.Http.HttpError" (hallazgo 14-dic-2026),
 * y un tercero creado quedaría sin poder borrarse desde la prueba.
 */
const TERCERO_EXISTENTE = '1000099598';
const ID_NUEVO = '900900901';
const DV_NUEVO = '8';
const APELLIDO = 'PruebaQA';
const NOMBRE = 'TerceroQA';

test.describe('Prueba Terceros - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteContableConfig.pagina);
    });

    test('Prueba Terceros formulario - Test HappgiLite', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiLiteContableConfig);
        await abrirMaestros(page, 'TERCEROS');
        // El grid debe cargar sin error (14-dic-2026 mostraba "System.Web.Http.HttpError" en test.happgi.com)
        await page.waitForTimeout(5000);
        await expect(page.locator('#gridTerceros .dx-error-row').filter({ visible: true }), 'El grid de terceros muestra error').toHaveCount(0);
        await expect(page.locator('#gridTerceros tr.dx-data-row').first(), 'El grid de terceros no trajo registros').toBeAttached({ timeout: 30000 });
        await page.locator('#gridTerceros .dx-icon.dx-icon-add').first().click();
        await expect(page.locator('#frmTercero').first(), 'No abrió el formulario de terceros').toBeVisible({ timeout: 15000 });
        // Validaciones de obligatorios
        await page.locator('#BtnGuardarTercero').first().click();
        await expect(page.locator('#summary_Terceros').first()).toContainText('Identificación requerida', { timeout: 10000 });
        await expect(page.locator('#summary_Terceros').first()).toContainText('Primer Apellido requerido');
        await expect(page.locator('#summary_Terceros').first()).toContainText('Primer Nombre es requerido');
        // Pestañas del formulario
        for (const pestana of ['Tributaria', 'Parametros', 'General']) {
            await page.locator(`#tabs_tercero_${pestana}`).first().click();
            await page.waitForTimeout(800);
        }
        // Identificación existente: avisa y no deja crear otro
        await escribir(page.locator('#txtTercero_Id .dx-texteditor-input'), TERCERO_EXISTENTE, { reemplazar: false });
        await page.keyboard.press('Tab');
        await expect(page.locator('.dx-toast-content').filter({ hasText: 'Ya existe un tercero' }).first(), 'No avisó que el tercero ya existe').toBeVisible({ timeout: 15000 });
        // Identificación nueva: calcula el dígito de verificación y arma el nombre (no se guarda)
        await escribir(page.locator('#txtTercero_Id .dx-texteditor-input'), ID_NUEVO);
        await page.keyboard.press('Tab');
        await page.waitForTimeout(2000);
        await expect(page.locator('#txtTercero_Dv .dx-texteditor-input').first(), 'No calculó el dígito de verificación').toHaveValue(DV_NUEVO, { timeout: 10000 });
        await escribir(page.locator('#txtTercero_PApellido .dx-texteditor-input'), APELLIDO, { reemplazar: false });
        await escribir(page.locator('#txtTercero_PNombre .dx-texteditor-input'), NOMBRE, { reemplazar: false });
        await page.keyboard.press('Tab');
        await page.waitForTimeout(1000);
        await expect(page.locator('#txtTercero_Nombre .dx-texteditor-input').first(), 'No armó el nombre del tercero').toHaveValue(new RegExp(`${APELLIDO}.*${NOMBRE}`));
        await page.locator('#BtnCancelarTercero').first().click();
        await cerrarPestana(page);
        await cerrarSesion(page);
    });
});
