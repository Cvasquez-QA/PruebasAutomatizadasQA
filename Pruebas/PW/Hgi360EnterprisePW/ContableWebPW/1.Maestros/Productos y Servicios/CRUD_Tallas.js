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

const CODIGO = 'pruebaCodigoTalla';
const DESCRIPCION = 'descTalla';
const DESCRIPCION_EDIT = 'nuevaDescTalla';
const ORDEN = '87';
const ORDEN_EDIT = '5';

async function ejecutarPruebaTallas(page, config) {
    await ingresarAplicacion(page, config);
        await abrirMaestros360(page, 'Tallas', 'productos');
        await eliminarRegistroSiExiste(page, '#gridTallas', CODIGO);
                //se adiciona
            await page.locator('#gridTallas .dx-icon.dx-icon-add').first().click();
            await escribir(page.locator('#txtTallas_StrIdTalla'), CODIGO, { reemplazar: false });
            await escribir(page.locator('#txtTallas_StrDescripcion .dx-texteditor-input'), DESCRIPCION, { reemplazar: false });
            await escribir(page.locator('#txtTallas_IntOrden .dx-texteditor-input'), ORDEN, { reemplazar: false });
            await page.locator('#BtnGuardarTallas .dx-icon.dx-icon-save').first().click();
            // await page.locator('.swal2-actions button').filter({ hasText: 'Aceptar' }).first().click();
            //Se valida la creación
            await expect(page.locator('#gridTallas td').filter({ hasText: ORDEN }).first(), 'no se encontro el registro creado').toBeAttached();
            //se edita
            await page.locator('#gridTallas [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1).click();
            await page.locator('#txtTallas_StrDescripcion').first().click();
            await page.keyboard.press('Control+A');
            await page.keyboard.press('Backspace');
            await escribir(page.locator('#txtTallas_StrDescripcion'), DESCRIPCION_EDIT, { reemplazar: false });
            await page.locator('#txtTallas_IntOrden .dx-texteditor-input').first().click();
            await page.keyboard.press('Control+A');
            await page.keyboard.press('Backspace');
            await escribir(page.locator('#txtTallas_IntOrden .dx-texteditor-input'), ORDEN_EDIT, { reemplazar: false });
            await page.locator('#BtnGuardarTallas .dx-icon.dx-icon-save').first().click();
            // await page.locator('.swal2-actions button').filter({ hasText: 'Aceptar' }).first().click();
            //Se valida la actualizacion
            await expect(page.locator('#gridTallas td').filter({ hasText: DESCRIPCION_EDIT }).first(), 'no se encontro el registro actualizado').toBeAttached();
            //Se elimina
        await eliminarRegistroDesdeGrid(page, '#gridTallas');
        await cerrarPestana360(page);
        await cerrarSesion360(page);
}

test.describe('CRUD_Tallas - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('Prueba CRUD Tallas mierp - Test Hgi360', async ({ page }) => {
        await ejecutarPruebaTallas(page, testAdminConfig);
    });
});

test.describe('CRUD_Tallas - Hgi360 Admin', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(hgiAdminConfig.pagina);
    });

    test('Prueba CRUD Tallas mierp - Hgi360 Admin', async ({ page }) => {
        await ejecutarPruebaTallas(page, hgiAdminConfig);
    });
});
