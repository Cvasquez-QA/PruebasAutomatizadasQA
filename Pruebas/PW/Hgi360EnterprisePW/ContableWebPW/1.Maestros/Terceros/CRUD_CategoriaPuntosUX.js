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

const CODIGO = 'MisPuntos';
const DESCRIPCION = 'MIDESCRIPCION';
const DESCRIPCION_EDIT = 'MINUEVADESCRIPCION';

/*
+++++++++++++++++++++++++++++++++++++++++++++
+++++++++++++++++++++++++++++++++++++++++++++
+++++++++++++++++++++++++++++++++++++++++++++
*/

async function ejecutarPruebaCategoriaPuntos(page, config) {
    await ingresarAplicacion(page, config);
        await abrirMaestros360(page, 'Categoria Puntos', 'terceros');
        await eliminarRegistroSiExiste(page, '#gridCategoriaPuntos', CODIGO);
        await page.locator('#gridCategoriaPuntos .dx-icon.dx-icon-add').first().click();
        //Se comienza con la inserción de datos para la creación de el registro
        await escribir(page.locator('#CategoriaPuntos_StrIdCategoriaPuntos'), CODIGO, { reemplazar: false });
        await escribir(page.locator('#txtCategoriaPuntos_StrDescripcion .dx-texteditor-input'), DESCRIPCION, { reemplazar: false });
        await page.locator('#BtnGuardarCategoriaPuntos span').filter({ hasText: 'Guardar' }).first().click();
        //Se valida la creación
        await page.waitForTimeout(3000);
        await expect(page.locator('#gridCategoriaPuntos td').filter({ hasText: CODIGO }).first()).toBeAttached();
        //Se edita el registro
        await page.locator('#gridCategoriaPuntos [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1).click();
        //Se comienza con la inserción de datos para la actualización de el registro
        await page.locator('#txtCategoriaPuntos_StrDescripcion .dx-texteditor-input').first().click();
        await page.keyboard.press('Control+A');
        await page.keyboard.press('Backspace');
        await escribir(page.locator('#txtCategoriaPuntos_StrDescripcion .dx-texteditor-input'), DESCRIPCION_EDIT, { reemplazar: false });
        await page.locator('#BtnGuardarCategoriaPuntos div').filter({ hasText: 'Guardar' }).first().click();
        //Se elimina el registro
        await page.waitForTimeout(4000);
        await page.locator('#gridCategoriaPuntos [class^="dx-button-mode-contained dx-eliminar-gestion dx-li"]').first().click();
        await page.locator('.swal2-actions button').filter({ hasText: 'Aceptar' }).first().click();
        await cerrarPestana360(page);
        await cerrarSesion360(page);
}

test.describe('CRUD_CategoriaPuntosUX - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('Prueba CATEGORIA PUNTOS testerp CRUD - Test Hgi360', async ({ page }) => {
        await ejecutarPruebaCategoriaPuntos(page, testAdminConfig);
    });
});

test.describe('CRUD_CategoriaPuntosUX - Hgi360 Admin', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(hgiAdminConfig.pagina);
    });

    test('Prueba CATEGORIA PUNTOS Hgi360 Admin CRUD - Hgi360 Admin', async ({ page }) => {
        await ejecutarPruebaCategoriaPuntos(page, hgiAdminConfig);
    });
});
