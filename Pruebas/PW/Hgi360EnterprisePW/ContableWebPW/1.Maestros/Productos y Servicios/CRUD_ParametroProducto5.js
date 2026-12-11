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

async function ejecutarPruebaParametroProducto5(page, config) {
    await ingresarAplicacion(page, config);
        await abrirMaestros360(page, 'PP5', 'productos');
        await eliminarRegistroSiExiste(page, '#gridProdParametro5', CODIGO);
        await page.locator('#gridProdParametro5 .dx-icon.dx-icon-add').first().click();
        await escribir(page.locator('#txtStrIdPParametro5'), CODIGO, { reemplazar: false });
        await escribir(page.locator('#txtProdParametro5_Descripcion .dx-texteditor-input'), DESCRIPCION, { reemplazar: false });
        await page.locator('#BtnGuardarProdParametro5 div').filter({ hasText: 'Guardar' }).first().click();
        //se edita
        await page.locator('#gridProdParametro5 [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1).click();
        await page.locator('#txtProdParametro5_Descripcion').first().click();
        await page.keyboard.press('Control+A');
        await page.keyboard.press('Backspace');
        await escribir(page.locator('#txtProdParametro5_Descripcion'), DESCRIPCION_EDIT, { reemplazar: false });
        await page.locator('#BtnGuardarProdParametro5 div').filter({ hasText: 'Guardar' }).first().click();
        //Se valida la actualizacion
        await page.waitForTimeout(2000);
        await expect(page.locator('#gridProdParametro5 td').filter({ hasText: DESCRIPCION_EDIT }).first(), 'no se encontro el registro actualizado').toBeAttached();
        //Se elimina
        await eliminarRegistroDesdeGrid(page, '#gridProdParametro5');
        await cerrarPestana360(page);
        await cerrarSesion360(page);
}

test.describe('CRUD_ParametroProducto5 - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('Prueba CRUD ParametroProd5 miERP - Test Hgi360', async ({ page }) => {
        await ejecutarPruebaParametroProducto5(page, testAdminConfig);
    });
});

test.describe('CRUD_ParametroProducto5 - Hgi360 Admin', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(hgiAdminConfig.pagina);
    });

    test('Prueba CRUD ParametroProd5 miERP - Hgi360 Admin', async ({ page }) => {
        await ejecutarPruebaParametroProducto5(page, hgiAdminConfig);
    });
});
