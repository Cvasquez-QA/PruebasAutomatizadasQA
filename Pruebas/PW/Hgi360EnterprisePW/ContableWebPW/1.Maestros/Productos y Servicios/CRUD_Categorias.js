import { test, expect } from '@playwright/test';
import {
    seleccionarOpcion,
    ingresarAplicacion,
    abrirMaestros360,
    eliminarRegistroSiExiste,
    cerrarSesion360,
    cerrarPestana360,
    eliminarRegistroDesdeGrid,
    escribir
} from '../../../../../../Funciones/HelpersHgi360PW.js';
import { testAdminConfig, hgiAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

const CODIGO = 'MiCategoria';
const DESCRIPCION = 'MIDESCRIPCION';
const DESCRIPCION_EDIT = 'MINUEVADESCRIPCION';
const CODIGO_PADRE = 'GENERAL';

/*
+++++++++++++++++++++++++++++++++++++++++++++
+++++++++++++++++++++++++++++++++++++++++++++
+++++++++++++++++++++++++++++++++++++++++++++
*/

async function ejecutarPruebaCategorias(page, config) {
    await ingresarAplicacion(page, config);
        await abrirMaestros360(page, 'Categorias', 'productos');
        await eliminarRegistroSiExiste(page, '#gridCategoriasProd', CODIGO);
        await page.locator('#gridCategoriasProd .dx-icon.dx-icon-add').first().click();
        //Se comienza con la inserción de datos para la creación de el registro
        await escribir(page.locator('#CategoriasProd_StrIdCategoria'), CODIGO, { reemplazar: false });
        await escribir(page.locator('#txtCategoriasProd_StrDescripcion .dx-texteditor-input'), DESCRIPCION, { reemplazar: false });
        await page.locator('#txtMaestroCategorias_CodigoPadre .dx-lookup-field').first().click();
    await seleccionarOpcion(page, CODIGO_PADRE);
    await page.locator('#txtCategoriasProd_IntEstado .dx-checkbox-icon').first().click();
    await page.locator('#txtCategoriasProd_IntMenu .dx-checkbox-icon').first().click();
    await page.locator('#BtnGuardarCategoriasProd div').filter({ hasText: 'Guardar' }).first().click();
    //El sistema NO permite guardar una Sector sin zona
    //Se valida la creación
    await page.waitForTimeout(3000);
    await expect(page.locator('#gridCategoriasProd td').filter({ hasText: CODIGO }).first()).toBeAttached();
    //Se edita el registro
    await page.locator('#gridCategoriasProd [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1).click();
    //Se comienza con la inserción de datos para la actualización de el registro
    await page.locator('#txtCategoriasProd_StrDescripcion .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');
    await escribir(page.locator('#txtCategoriasProd_StrDescripcion .dx-texteditor-input'), DESCRIPCION_EDIT, { reemplazar: false });
    await page.locator('#BtnGuardarCategoriasProd div').filter({ hasText: 'Guardar' }).first().click();
    //Se elimina el registro
    await page.waitForTimeout(4000);
        await eliminarRegistroDesdeGrid(page, '#gridCategoriasProd');
        await cerrarPestana360(page);
        await cerrarSesion360(page);
}

test.describe('CRUD_Categorias - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('Prueba CATEGORIAS testerp CRUD - Test Hgi360', async ({ page }) => {
        await ejecutarPruebaCategorias(page, testAdminConfig);
    });
});

test.describe('CRUD_Categorias - Hgi360 Admin', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(hgiAdminConfig.pagina);
    });

    test('Prueba CATEGORIAS Hgi360 Admin CRUD - Hgi360 Admin', async ({ page }) => {
        await ejecutarPruebaCategorias(page, hgiAdminConfig);
    });
});
