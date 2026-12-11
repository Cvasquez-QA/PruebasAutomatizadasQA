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

const CODIGO = 'MiParentesco';
const DESCRIPCION = 'MIDESCRIPCION';
const DESCRIPCION_EDIT = 'MINUEVADESCRIPCION';

/*
+++++++++++++++++++++++++++++++++++++++++++++
+++++++++++++++++++++++++++++++++++++++++++++
+++++++++++++++++++++++++++++++++++++++++++++
*/

async function ejecutarPruebaParentesco(page, config) {
    await ingresarAplicacion(page, config);
        await abrirMaestros360(page, 'Parentesco', 'terceros');
        await eliminarRegistroSiExiste(page, '#gridParentesco', CODIGO);
        await page.locator('#gridParentesco .dx-icon.dx-icon-add').first().click();
        //Se comienza con la inserción de datos para la creación de el registro
        await escribir(page.locator('#Parentesco_StrIdParentesco'), CODIGO, { reemplazar: false });
        await escribir(page.locator('#txtParentesco_StrDescripcion .dx-texteditor-input'), DESCRIPCION, { reemplazar: false });
        await page.locator('#BtnGuardarParentesco span').filter({ hasText: 'Guardar' }).first().click();
        //Se valida la creación
        await page.waitForTimeout(3000);
        await expect(page.locator('#gridParentesco td').filter({ hasText: CODIGO }).first()).toBeAttached();
        //Se edita el registro
        await page.locator('#gridParentesco [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1).click();
        //Se comienza con la inserción de datos para la actualización de el registro
        await page.locator('#txtParentesco_StrDescripcion .dx-texteditor-input').first().click();
        await page.keyboard.press('Control+A');
        await page.keyboard.press('Backspace');
        await escribir(page.locator('#txtParentesco_StrDescripcion .dx-texteditor-input'), DESCRIPCION_EDIT, { reemplazar: false });
        await page.locator('#BtnGuardarParentesco div').filter({ hasText: 'Guardar' }).first().click();
        //Se elimina el registro
        await page.waitForTimeout(4000);
        await eliminarRegistroDesdeGrid(page, '#gridParentesco');
        await cerrarPestana360(page);
        await cerrarSesion360(page);
}

test.describe('CRUD_ParentescoUX - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('Prueba PARENTESCO testerp CRUD - Test Hgi360', async ({ page }) => {
        await ejecutarPruebaParentesco(page, testAdminConfig);
    });
});

test.describe('CRUD_ParentescoUX - Hgi360 Admin', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(hgiAdminConfig.pagina);
    });

    test('Prueba PARENTESCO Hgi360 Admin CRUD - Hgi360 Admin', async ({ page }) => {
        await ejecutarPruebaParentesco(page, hgiAdminConfig);
    });
});
