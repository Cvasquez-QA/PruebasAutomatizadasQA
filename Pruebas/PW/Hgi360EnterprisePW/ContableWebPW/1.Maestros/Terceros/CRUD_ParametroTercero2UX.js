import { test, expect } from '@playwright/test';
import {
    ingresarAplicacion,
    abrirMaestros360,
    eliminarRegistroSiExiste,
    cerrarSesion360,
    cerrarPestana360,
    escribir
} from '../../../../../../Funciones/HelpersHgi360PW.js';
import { testAdminConfig, hgiAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

const CODIGO = 'MiParam2';
const DESCRIPCION = 'MIDESCRIPCION';
const DESCRIPCION_EDIT = 'MINUEVADESCRIPCION';

/*
+++++++++++++++++++++++++++++++++++++++++++++
+++++++++++++++++++++++++++++++++++++++++++++
+++++++++++++++++++++++++++++++++++++++++++++
*/

async function ejecutarPruebaParametroTercero2(page, config) {
    await ingresarAplicacion(page, config);
        await abrirMaestros360(page, 'PT2', 'terceros');
        await eliminarRegistroSiExiste(page, '#gridTerParametro2', CODIGO);
        await page.locator('#gridTerParametro2 .dx-icon.dx-icon-add').first().click();
        //Se comienza con la inserción de datos para la creación de el registro
        await escribir(page.locator('#TerParametro2_StrIdParametro'), CODIGO, { reemplazar: false });
        await escribir(page.locator('#txtTerParametro2_StrDescripcion .dx-texteditor-input'), DESCRIPCION, { reemplazar: false });
        await page.locator('#BtnGuardarTerParametro2 span').filter({ hasText: 'Guardar' }).first().click();
        //El sistema NO permite guardar una Sector sin zona
        //Se valida la creación
        await page.waitForTimeout(3000);
        await expect(page.locator('#gridTerParametro2 td').filter({ hasText: CODIGO }).first()).toBeAttached();
        //Se edita el registro
        await page.locator('#gridTerParametro2 [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1).click();
        //Se comienza con la inserción de datos para la actualización de el registro
        await page.locator('#txtTerParametro2_StrDescripcion .dx-texteditor-input').first().click();
        await page.keyboard.press('Control+A');
        await page.keyboard.press('Backspace');
        await escribir(page.locator('#txtTerParametro2_StrDescripcion .dx-texteditor-input'), DESCRIPCION_EDIT, { reemplazar: false });
        await page.locator('#BtnGuardarTerParametro2 div').filter({ hasText: 'Guardar' }).first().click();
        //Se elimina el registro
        await page.waitForTimeout(4000);
        await page.locator('#gridTerParametro2 [class^="dx-button-mode-contained dx-eliminar-gestion dx-li"]').first().click();
        await page.locator('.swal2-actions button').filter({ hasText: 'Aceptar' }).first().click();
        await cerrarPestana360(page);
        await cerrarSesion360(page);
}

test.describe('CRUD_ParametroTercero2UX - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('Prueba PARAMETRO TERCERO 2 testerp CRUD - Test Hgi360', async ({ page }) => {
        await ejecutarPruebaParametroTercero2(page, testAdminConfig);
    });
});

test.describe('CRUD_ParametroTercero2UX - Hgi360 Admin', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(hgiAdminConfig.pagina);
    });

    test('Prueba PARAMETRO TERCERO 2 Hgi360 Admin CRUD - Hgi360 Admin', async ({ page }) => {
        await ejecutarPruebaParametroTercero2(page, hgiAdminConfig);
    });
});
