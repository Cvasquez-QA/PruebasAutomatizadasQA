import { test, expect } from '@playwright/test';
import {
    ingresarAplicacion,
    abrirMaestros360,
    eliminarRegistroSiExiste,
    cerrarSesion360,
    cerrarPestana360,
    eliminarRegistroDesdeGrid,
    escribir
} from '../../../../../../Funciones/HelpersHgi360PW.js';
import { testAdminConfig, hgiAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

const CODIGO = 'pruebaCodigoColor';
const DESCRIPCION = 'descColor';
const DESCRIPCION_EDIT = 'nuevaDescColor';
const ORDEN = '87';
const ORDEN_EDIT = '4';

/*
+++++++++++++++++++++++++++++++++++++++++++++
+++++++++++++++++++++++++++++++++++++++++++++
+++++++++++++++++++++++++++++++++++++++++++++
*/

async function ejecutarPruebaColores(page, config) {
    await ingresarAplicacion(page, config);
        await abrirMaestros360(page, 'Colores', 'productos');
        await eliminarRegistroSiExiste(page, '#gridColores', CODIGO);
                //se adiciona
            await page.locator('#gridColores .dx-icon.dx-icon-add').first().click();
            await escribir(page.locator('#Colores_StrIdColor'), CODIGO, { reemplazar: false });
            await escribir(page.locator('#txtColores_StrDescripcion .dx-texteditor-input'), DESCRIPCION, { reemplazar: false });
            await escribir(page.locator('#txtColores_IntOrden .dx-texteditor-input'), ORDEN, { reemplazar: false });
            await page.locator('#txtColores_Color .dx-dropdowneditor-icon').first().click();
            await page.locator('[data-bind="dxControlsDescendantBindings: true"] [class^="dx-colorview-palette-gradient dx-colorview-palette"]').nth(1).click();
            await page.locator('span').filter({ hasText: 'Aceptar' }).first().click();
            await page.locator('#BtnGuardarColores .dx-icon.dx-icon-save').first().click();
            //Se valida la creación
            await page.waitForTimeout(1500);
            await expect(page.locator('#gridColores td').filter({ hasText: DESCRIPCION }).first(), 'no se encontro el registro creado').toBeAttached();
            //se edita
            await page.locator('#gridColores [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1).click();
            await page.locator('#txtColores_StrDescripcion').first().click();
            await page.keyboard.press('Control+A');
            await page.keyboard.press('Backspace');
            await escribir(page.locator('#txtColores_StrDescripcion'), DESCRIPCION_EDIT, { reemplazar: false });
            await page.locator('#txtColores_IntOrden .dx-texteditor-input').first().click();
            await page.keyboard.press('Control+A');
            await page.keyboard.press('Backspace');
            await escribir(page.locator('#txtColores_IntOrden .dx-texteditor-input'), ORDEN_EDIT, { reemplazar: false });
            await page.locator('#BtnGuardarColores .dx-icon.dx-icon-save').first().click();
            //Se valida la actualizacion
            await expect(page.locator('#gridColores td').filter({ hasText: DESCRIPCION_EDIT }).first(), 'no se encontro el registro actualizado').toBeAttached();
            //Se elimina
        await eliminarRegistroDesdeGrid(page, '#gridColores');
        await cerrarPestana360(page);
        await cerrarSesion360(page);
}

test.describe('CRUD_Colores - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('Prueba CRUD Colors mierp - Test Hgi360', async ({ page }) => {
        await ejecutarPruebaColores(page, testAdminConfig);
    });
});

test.describe('CRUD_Colores - Hgi360 Admin', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(hgiAdminConfig.pagina);
    });

    test('Prueba CRUD Colors mierp - Hgi360 Admin', async ({ page }) => {
        await ejecutarPruebaColores(page, hgiAdminConfig);
    });
});
