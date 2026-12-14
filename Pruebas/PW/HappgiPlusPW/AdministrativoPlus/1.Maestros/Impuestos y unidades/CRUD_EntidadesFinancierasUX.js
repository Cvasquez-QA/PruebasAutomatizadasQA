import {
    test,
    expect,
    ingresarAplicacion,
    cerrarSesion,
    abrirMaestros,
    eliminarRegistroSiExiste,
    eliminarRegistroDesdeGrid,
    cerrarPestana,
    escribir,
    esVisible
} from '../../../../../../Funciones/HelpersHappgiPW.js';
import { testHappgiAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Maestros > Entidades Financieras: crear, editar y eliminar. Formulario revisado en vivo el 14-dic-2026 (empresa 8902, AutAdmin):
 * código #txtIdEntidadfoco, descripción, código ACH y Guardar #BtnActualizarEntidadFinanciera.
 */
const CODIGO = 'QA9';
const DESCRIPCION = 'EntidadQA';
const DESCRIPCION_EDIT = 'EntidadQAEditada';
const CODIGO_ACH = '9999';
const MENSAJE_GUARDADO = 'Registro almacenado con éxito';
const MENSAJE_ELIMINADO = 'Registro eliminado con éxito';

test.describe('Prueba Entidades Financieras - Test Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiAdminConfig.pagina);
    });

    test('Prueba Entidades Financieras CRUD - Test Happgi', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiAdminConfig);
        await abrirMaestros(page, 'ENTIDADES FINANCIERAS');
        await eliminarRegistroSiExiste(page, '#gridEntidadesFinancieras', CODIGO);
        await page.locator('#gridEntidadesFinancieras .dx-icon.dx-icon-add').first().click();
        await escribir(page.locator('#txtIdEntidadfoco'), CODIGO, { reemplazar: false });
        await escribir(page.locator('#txtEntidadFinanciera_Descripcion .dx-texteditor-input'), DESCRIPCION, { reemplazar: false });
        await escribir(page.locator('#txtEntidadFinanciera_CodigoAch .dx-texteditor-input'), CODIGO_ACH, { reemplazar: false });
        await page.locator('#BtnActualizarEntidadFinanciera').first().click();
        await expect(page.locator('.dx-toast-content').filter({ hasText: MENSAJE_GUARDADO }).first(), 'No guardó la entidad').toBeVisible({ timeout: 15000 });
        if (await esVisible(page.locator('#BtnCancelarEntidadFinanciera'))) {
            await page.locator('#BtnCancelarEntidadFinanciera').first().click();
        }
        await page.waitForTimeout(1500);
        await escribir(page.locator('#gridEntidadesFinancieras .dx-texteditor-input').first(), CODIGO);
        await page.waitForTimeout(2000);
        await expect(page.locator('#gridEntidadesFinancieras td').filter({ hasText: CODIGO }).first(), 'La entidad no aparece en el grid').toBeAttached();
        // Editar la descripción
        await page.locator('#gridEntidadesFinancieras [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1).click();
        await escribir(page.locator('#txtEntidadFinanciera_Descripcion .dx-texteditor-input'), DESCRIPCION_EDIT);
        await page.locator('#BtnActualizarEntidadFinanciera').first().click();
        await expect(page.locator('.dx-toast-content').filter({ hasText: MENSAJE_GUARDADO }).first(), 'No actualizó la entidad').toBeVisible({ timeout: 15000 });
        if (await esVisible(page.locator('#BtnCancelarEntidadFinanciera'))) {
            await page.locator('#BtnCancelarEntidadFinanciera').first().click();
        }
        await page.waitForTimeout(1500);
        // Eliminar
        await eliminarRegistroDesdeGrid(page, '#gridEntidadesFinancieras');
        await expect(page.locator('.dx-toast-content').filter({ hasText: MENSAJE_ELIMINADO }).first(), 'No eliminó la entidad').toBeVisible({ timeout: 15000 });
        await cerrarPestana(page);
        await cerrarSesion(page);
    });
});
