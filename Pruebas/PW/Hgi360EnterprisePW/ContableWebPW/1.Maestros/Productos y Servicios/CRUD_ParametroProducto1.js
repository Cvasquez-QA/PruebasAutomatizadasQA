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

const CODIGO = 'pruebaCodigoEdicion';
const DESCRIPCION = 'descEdicion';
const DESCRIPCION_EDIT = 'nuevaDescEdicion';

/*
+++++++++++++++++++++++++++++++++++++++++++++
+++++++++++++++++++++++++++++++++++++++++++++
+++++++++++++++++++++++++++++++++++++++++++++
*/

async function ejecutarPruebaParametroProducto1(page, config) {
    await ingresarAplicacion(page, config);
        await abrirMaestros360(page, 'PP1', 'productos');
        await eliminarRegistroSiExiste(page, '#gridProdParametro1', CODIGO);
        await page.locator('#gridProdParametro1 .dx-icon.dx-icon-add').first().click();
        await escribir(page.locator('#txtStrIdPParametro1'), CODIGO, { reemplazar: false });
        await escribir(page.locator('#txtProdParametro1_Descripcion .dx-texteditor-input'), DESCRIPCION, { reemplazar: false });
        await page.locator('#BtnGuardarProdParametro1 div').filter({ hasText: 'Guardar' }).first().click();
        //se edita
        await page.locator('#gridProdParametro1 [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1).click();
        await page.locator('#ProdParametro1_StrDescripcion').first().click();
        await page.keyboard.press('Control+A');
        await page.keyboard.press('Backspace');
        await escribir(page.locator('#ProdParametro1_StrDescripcion'), DESCRIPCION_EDIT, { reemplazar: false });
        await page.locator('#BtnGuardarProdParametro1 div').filter({ hasText: 'Guardar' }).first().click();
        //Se valida la actualizacion
        await page.waitForTimeout(2000);
        await expect(page.locator('#gridProdParametro1 td').filter({ hasText: DESCRIPCION_EDIT }).first(), 'no se encontro el registro actualizado').toBeAttached();
        //Se elimina
        await eliminarRegistroDesdeGrid(page, '#gridProdParametro1');
        await cerrarPestana360(page);
        await cerrarSesion360(page);
}

test.describe('CRUD_ParametroProducto1 - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('Prueba CRUD ParametroProd1 miERP - Test Hgi360', async ({ page }) => {
        await ejecutarPruebaParametroProducto1(page, testAdminConfig);
    });
});

test.describe('CRUD_ParametroProducto1 - Hgi360 Admin', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(hgiAdminConfig.pagina);
    });

    test('Prueba CRUD ParametroProd1 miERP - Hgi360 Admin', async ({ page }) => {
        await ejecutarPruebaParametroProducto1(page, hgiAdminConfig);
    });
});
