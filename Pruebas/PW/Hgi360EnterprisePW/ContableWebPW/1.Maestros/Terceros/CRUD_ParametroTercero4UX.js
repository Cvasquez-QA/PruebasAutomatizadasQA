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

const CODIGO = 'MiParam4';
const DESCRIPCION = 'MIDESCRIPCION';
const DESCRIPCION_EDIT = 'MINUEVADESCRIPCION';

/*
+++++++++++++++++++++++++++++++++++++++++++++
+++++++++++++++++++++++++++++++++++++++++++++
+++++++++++++++++++++++++++++++++++++++++++++
*/

async function ejecutarPruebaParametroTercero4(page, config) {
    await ingresarAplicacion(page, config);
        await abrirMaestros360(page, 'PT4', 'terceros');
        await eliminarRegistroSiExiste(page, '#gridTerParametro4', CODIGO);
        await page.locator('#gridTerParametro4 .dx-icon.dx-icon-add').first().click();
        //Se comienza con la inserción de datos para la creación de el registro
        await escribir(page.locator('#TerParametro4_StrIdParametro'), CODIGO, { reemplazar: false });
        await escribir(page.locator('#txtTerParametro4_StrDescripcion .dx-texteditor-input'), DESCRIPCION, { reemplazar: false });
        await page.locator('#BtnGuardarTerParametro4 span').filter({ hasText: 'Guardar' }).first().click();
        //El sistema NO permite guardar una Sector sin zona
        //Se valida la creación
        await page.waitForTimeout(3000);
        await expect(page.locator('#gridTerParametro4 td').filter({ hasText: CODIGO }).first()).toBeAttached();
        //Se edita el registro
        await page.locator('#gridTerParametro4 [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1).click();
        //Se comienza con la inserción de datos para la actualización de el registro
        await page.locator('#txtTerParametro4_StrDescripcion .dx-texteditor-input').first().click();
        await page.keyboard.press('Control+A');
        await page.keyboard.press('Backspace');
        await escribir(page.locator('#txtTerParametro4_StrDescripcion .dx-texteditor-input'), DESCRIPCION_EDIT, { reemplazar: false });
        await page.locator('#BtnGuardarTerParametro4 div').filter({ hasText: 'Guardar' }).first().click();
        //Se elimina el registro
        await page.waitForTimeout(4000);
        await page.locator('#gridTerParametro4 [class^="dx-button-mode-contained dx-eliminar-gestion dx-li"]').first().click();
        await page.locator('.swal2-actions button').filter({ hasText: 'Aceptar' }).first().click();
        await cerrarPestana360(page);
        await cerrarSesion360(page);
}

test.describe('CRUD_ParametroTercero4UX - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('Prueba PARAMETRO TERCERO 4 testerp CRUD - Test Hgi360', async ({ page }) => {
        await ejecutarPruebaParametroTercero4(page, testAdminConfig);
    });
});

test.describe('CRUD_ParametroTercero4UX - Hgi360 Admin', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(hgiAdminConfig.pagina);
    });

    test('Prueba PARAMETRO TERCERO 4 Hgi360 Admin CRUD - Hgi360 Admin', async ({ page }) => {
        await ejecutarPruebaParametroTercero4(page, hgiAdminConfig);
    });
});
