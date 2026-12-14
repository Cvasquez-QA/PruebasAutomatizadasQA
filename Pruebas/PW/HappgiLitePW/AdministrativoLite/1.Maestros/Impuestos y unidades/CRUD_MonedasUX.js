import {
    test,
    expect,
    ingresarAplicacion,
    cerrarSesion,
    abrirMaestros,
    eliminarRegistroSiExiste,
    eliminarRegistroDesdeGrid,
    cerrarPestana,
    seleccionarOpcion,
    escribir
} from '../../../../../../Funciones/HelpersHappgiPW.js';
import { testHappgiLiteAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Maestros > Monedas: crear, editar y eliminar. Formulario revisado en vivo el 14-dic-2026 (empresa 8901, AutAdmin):
 * código #txtStrIdMoneda, descripción, Código ISO (lookup) y Guardar #BtnGuardarMoneda (el formulario queda abierto
 * después de guardar; se cierra con #BtnCancelarMoneda). Mensajes: "Registro almacenado con éxito" / "Registro eliminado con éxito".
 */
const CODIGO = 'QA9';
const DESCRIPCION = 'MonedaQA';
const DESCRIPCION_EDIT = 'MonedaQAEditada';
const FILTRO_ISO = 'COP';
const OPCION_ISO = 'COP - Peso colombiano';
const MENSAJE_GUARDADO = 'Registro almacenado con éxito';
const MENSAJE_ELIMINADO = 'Registro eliminado con éxito';

test.describe('Prueba Monedas - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteAdminConfig.pagina);
    });

    test('Prueba Monedas CRUD - Test HappgiLite', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiLiteAdminConfig);
        await abrirMaestros(page, 'MONEDAS');
        await eliminarRegistroSiExiste(page, '#gridMonedas', CODIGO);
        await page.locator('#gridMonedas .dx-icon.dx-icon-add').first().click();
        await escribir(page.locator('#txtStrIdMoneda'), CODIGO, { reemplazar: false });
        await escribir(page.locator('#txtMoneda_Descripcion .dx-texteditor-input'), DESCRIPCION, { reemplazar: false });
        await page.locator('#txtMoneda_CodigoFE_ISO .dx-lookup-field').first().click();
        await escribir(page.locator('.dx-overlay-content .dx-texteditor-input').filter({ visible: true }).first(), FILTRO_ISO, { reemplazar: false });
        await page.waitForTimeout(2000);
        await seleccionarOpcion(page, OPCION_ISO);
        await page.locator('#BtnGuardarMoneda').first().click();
        await expect(page.locator('.dx-toast-content').filter({ hasText: MENSAJE_GUARDADO }).first(), 'No guardó la moneda').toBeVisible({ timeout: 15000 });
        await page.locator('#BtnCancelarMoneda').first().click();
        await page.waitForTimeout(1500);
        await escribir(page.locator('#gridMonedas .dx-texteditor-input').first(), CODIGO);
        await page.waitForTimeout(2000);
        await expect(page.locator('#gridMonedas td').filter({ hasText: CODIGO }).first(), 'La moneda no aparece en el grid').toBeAttached();
        // Editar la descripción
        await page.locator('#gridMonedas [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1).click();
        await escribir(page.locator('#txtMoneda_Descripcion .dx-texteditor-input'), DESCRIPCION_EDIT);
        await page.locator('#BtnGuardarMoneda').first().click();
        await expect(page.locator('.dx-toast-content').filter({ hasText: MENSAJE_GUARDADO }).first(), 'No actualizó la moneda').toBeVisible({ timeout: 15000 });
        await page.locator('#BtnCancelarMoneda').first().click();
        await page.waitForTimeout(1500);
        await expect(page.locator('#gridMonedas td').filter({ hasText: DESCRIPCION_EDIT }).first(), 'No se ve la descripción editada').toBeAttached({ timeout: 10000 });
        // Eliminar
        await eliminarRegistroDesdeGrid(page, '#gridMonedas');
        await expect(page.locator('.dx-toast-content').filter({ hasText: MENSAJE_ELIMINADO }).first(), 'No eliminó la moneda').toBeVisible({ timeout: 15000 });
        await cerrarPestana(page);
        await cerrarSesion(page);
    });
});
