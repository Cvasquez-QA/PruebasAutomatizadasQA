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

const CODIGO = 'MiParam1';
const DESCRIPCION = 'MIDESCRIPCION';
const DESCRIPCION_EDIT = 'MINUEVADESCRIPCION';

/*
+++++++++++++++++++++++++++++++++++++++++++++
+++++++++++++++++++++++++++++++++++++++++++++
+++++++++++++++++++++++++++++++++++++++++++++
*/

async function ejecutarPruebaParametroTercero1(page, config) {
    await ingresarAplicacion(page, config);
        await abrirMaestros360(page, 'PT1', 'terceros');
        await eliminarRegistroSiExiste(page, '#gridTerParametro1', CODIGO);
        await page.locator('#gridTerParametro1 .dx-icon.dx-icon-add').first().click();
        //Se comienza con la inserción de datos para la creación de el registro
        await escribir(page.locator('#TerParametro1_StrIdParametro'), CODIGO, { reemplazar: false });
        await escribir(page.locator('#txtTerParametro1_StrDescripcion .dx-texteditor-input'), DESCRIPCION, { reemplazar: false });
        await page.locator('#BtnGuardarTerParametro1 span').filter({ hasText: 'Guardar' }).first().click();
        //El sistema NO permite guardar una Sector sin zona
        //Se valida la creación
        await page.waitForTimeout(3000);
        await expect(page.locator('#gridTerParametro1 td').filter({ hasText: CODIGO }).first()).toBeAttached();
        //Se edita el registro
        await page.locator('#gridTerParametro1 [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1).click();
        //Se comienza con la inserción de datos para la actualización de el registro
        await page.locator('#txtTerParametro1_StrDescripcion .dx-texteditor-input').first().click();
        await page.keyboard.press('Control+A');
        await page.keyboard.press('Backspace');
        await escribir(page.locator('#txtTerParametro1_StrDescripcion .dx-texteditor-input'), DESCRIPCION_EDIT, { reemplazar: false });
        await page.locator('#BtnGuardarTerParametro1 div').filter({ hasText: 'Guardar' }).first().click();
        //Se elimina el registro
        await page.waitForTimeout(4000);
        await page.locator('#gridTerParametro1 [class^="dx-button-mode-contained dx-eliminar-gestion dx-li"]').first().click();
        await page.locator('.swal2-actions button').filter({ hasText: 'Aceptar' }).first().click();
        await cerrarPestana360(page);
        await cerrarSesion360(page);
}

test.describe('CRUD_ParametroTercero1UX - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('Prueba PARAMETRO TERCERO 1 testerp CRUD - Test Hgi360', async ({ page }) => {
        await ejecutarPruebaParametroTercero1(page, testAdminConfig);
    });
});

test.describe('CRUD_ParametroTercero1UX - Hgi360 Admin', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(hgiAdminConfig.pagina);
    });

    test('Prueba PARAMETRO TERCERO 1 Hgi360 Admin CRUD - Hgi360 Admin', async ({ page }) => {
        await ejecutarPruebaParametroTercero1(page, hgiAdminConfig);
    });
});
