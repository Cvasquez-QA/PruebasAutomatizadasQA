import { test, expect } from '@playwright/test';
import {
    ingresarAplicacion,
    abrirMaestros360,
    seleccionarOpcion,
    eliminarRegistroSiExiste,
    cerrarSesion360,
    cerrarPestana360,
    eliminarRegistroDesdeGrid,
    escribir
} from '../../../../../../Funciones/HelpersHgi360PW.js';
import { testAdminConfig, hgiAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

const CODIGO = 'mibodega123';
const DESCRIPCION = 'descripcionmibodega';
const DIRECCION = 'direcciónmibidega123';
const TELEFONO = '1623456as';
const RESPONSABLE = 'no sé';
const DESCRIPCION_EDIT = 'nueva descripcion bodega';
const RESPONSABLE_EDIT = 'nuevoresponsablebodega';
const OPCION_PRECIO_1 = 'Precio 1';

async function ejecutarPrueba(page, config, ingresar) {
    await ingresar(page, config);
        await abrirMaestros360(page, 'Bodegas', 'localizacion');
        await eliminarRegistroSiExiste(page, '#gridBodegas', CODIGO);
        await page.locator('#gridBodegas .dx-icon.dx-icon-add').first().click();
        await escribir(page.locator('#txtIdBodegafocus'), CODIGO, { reemplazar: false });
        await escribir(page.locator('#txtBodega_Descripcion .dx-texteditor-input'), DESCRIPCION, { reemplazar: false });
        await escribir(page.locator('#txtBodega_Direccion .dx-texteditor-input'), DIRECCION, { reemplazar: false });
        await escribir(page.locator('#txtBodega_Telefono .dx-texteditor-input'), TELEFONO, { reemplazar: false });
        await page.locator('#txtBodega_Responsable .dx-texteditor-input').first().click();
        await escribir(page.locator('#txtBodega_Responsable .dx-texteditor-input'), RESPONSABLE, { reemplazar: false });
        await page.locator('#txtBodega_ListaPrecios .dx-lookup-field').first().click();
        await page.locator('#txtBodega_Estado .dx-radiobutton-icon').nth(2).click();
        await page.locator('#BtnActualizarBodega span').filter({ hasText: 'Guardar' }).first().click();
        await page.waitForTimeout(4000);
        await expect(page.locator('#gridBodegas td').filter({ hasText: CODIGO }).first()).toBeAttached();
        await page.locator('#gridBodegas [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1).click();
        await page.locator('#txtBodega_Descripcion .dx-texteditor-input').first().click();
        await page.keyboard.press('Control+A');
        await page.keyboard.press('Backspace');
        await escribir(page.locator('#txtBodega_Descripcion .dx-texteditor-input'), DESCRIPCION_EDIT, { reemplazar: false });
        await page.locator('#txtBodega_Responsable .dx-texteditor-input').first().click();
        await page.keyboard.press('Control+A');
        await page.keyboard.press('Backspace');
        await escribir(page.locator('#txtBodega_Responsable .dx-texteditor-input'), RESPONSABLE_EDIT, { reemplazar: false });
        await page.locator('#txtBodega_ListaPrecios .dx-lookup-field').first().click();
    await seleccionarOpcion(page, OPCION_PRECIO_1);
    await page.locator('#txtBodega_Estado .dx-radiobutton-icon').first().click();
    await page.locator('#BtnActualizarBodega span').filter({ hasText: 'Guardar' }).first().click();
    await page.waitForTimeout(4000);
        await eliminarRegistroDesdeGrid(page, '#gridBodegas');
        await cerrarPestana360(page);
        await cerrarSesion360(page);
}

test.describe('Prueba Bodegas - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('Prueba Bodegas Test Hgi360 CRUD - Test Hgi360', async ({ page }) => {
        await ejecutarPrueba(page, testAdminConfig, ingresarAplicacion);
    });
});

test.describe('Prueba Bodegas - Hgi360 Admin', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(hgiAdminConfig.pagina);
    });

    test('Prueba Bodegas CRUD - Hgi360 Admin', async ({ page }) => {
        await ejecutarPrueba(page, hgiAdminConfig, ingresarAplicacion);
    });
});
