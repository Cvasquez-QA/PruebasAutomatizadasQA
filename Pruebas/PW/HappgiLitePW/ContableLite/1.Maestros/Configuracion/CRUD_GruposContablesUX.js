import {
    test,
    expect,
    ingresarAplicacion,
    cerrarSesion,
    abrirMaestros,
    cerrarPestana,
    eliminarRegistroSiExiste,
    eliminarRegistroDesdeGrid,
    escribir
} from '../../../../../../Funciones/HelpersHappgiPW.js';
import { testHappgiLiteContableConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Contable > Maestros > Grupos Contables. Grabada en vivo el 14-dic-2026 en Plus (8902) y pantalla/grid confirmados en Lite 8901 (AutContable).
 * Código numérico (el ERP rechaza letras: "El código no debe contener letras ni caracteres especiales").
 * Crea el grupo 99, edita la descripción (el código queda de solo lectura) y lo elimina.
 * El grid no se refresca solo después de eliminar: se usa el botón Actualizar.
 */
const GRID = '#gridGruposContables';
const CODIGO = '99';
const DESCRIPCION = 'GrupoContableQA';
const DESCRIPCION_EDIT = 'GrupoContableQAEditado';

const fila = (page, texto) => page.locator(`${GRID} tr.dx-data-row`).filter({ hasText: texto });
const actualizarGrid = page => page.locator(`${GRID} .dx-toolbar .dx-button[aria-label="refresh"]`).first().click();

test.describe('Prueba Grupos Contables - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteContableConfig.pagina);
    });

    test('Prueba Grupos Contables CRUD - Test HappgiLite', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiLiteContableConfig);
        await abrirMaestros(page, 'Grupos Contables');
        await expect(page.locator(GRID), 'No cargó el grid de Grupos Contables').toBeVisible({ timeout: 20000 });
        await eliminarRegistroSiExiste(page, GRID, CODIGO);
        await actualizarGrid(page);

        // Crear
        await page.locator(`${GRID} .dx-toolbar .dx-button[aria-label="add"]`).first().click();
        await escribir(page.locator('#txtGrupoContable_Id .dx-texteditor-input'), CODIGO);
        await escribir(page.locator('#txtGrupoContable_Descripcion .dx-texteditor-input'), DESCRIPCION);
        await page.locator('#BtnGuardarGrupoContable').first().click();
        await expect(fila(page, DESCRIPCION).first(), 'El grupo contable no quedó en el grid').toBeAttached({ timeout: 15000 });

        // Editar
        await fila(page, DESCRIPCION).first().locator('.dx-link-edit.dx-icon-edit').click();
        await expect(page.locator('#txtGrupoContable_Id .dx-texteditor-input'), 'El código debe quedar de solo lectura al editar')
            .toHaveAttribute('readonly', /.*/);
        await escribir(page.locator('#txtGrupoContable_Descripcion .dx-texteditor-input'), DESCRIPCION_EDIT);
        await page.locator('#BtnGuardarGrupoContable').first().click();
        await expect(fila(page, DESCRIPCION_EDIT).first(), 'No se guardó la descripción editada').toBeAttached({ timeout: 15000 });

        // Eliminar
        await eliminarRegistroSiExiste(page, GRID, DESCRIPCION_EDIT, 1);
        await actualizarGrid(page);
        await expect(fila(page, DESCRIPCION_EDIT), 'El grupo contable no se eliminó').toHaveCount(0, { timeout: 15000 });
        await cerrarPestana(page);
        await cerrarSesion(page);
    });
});
