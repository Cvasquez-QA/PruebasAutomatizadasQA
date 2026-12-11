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

const CODIGO = 'codUni';
const DESCRIPCION = 'midescunidad';
const OPCION_CODIGO_DIAN = '91 - alimenta';
const DESCRIPCION_EDIT = 'minuevadescunidad';
const OPCION_CODIGO_DIAN_EDIT = 'A1 - 15 calorías C';

async function ejecutarPrueba(page, config, ingresar) {
    await ingresar(page, config);
        await abrirMaestros360(page, 'Unidades', 'impuestos');
        await eliminarRegistroSiExiste(page, '#gridUnidades', CODIGO);
        await page.locator('#gridUnidades .dx-icon.dx-icon-add').first().click();
        await escribir(page.locator('#txtStrIdUnidad'), CODIGO, { reemplazar: false });
        await escribir(page.locator('#txtUnidad_Descripcion .dx-texteditor-input'), DESCRIPCION, { reemplazar: false });
        await page.locator('#txtUnidad_Codigo_DIAN .dx-lookup-field').first().click();
    await seleccionarOpcion(page, OPCION_CODIGO_DIAN);
    await page.locator('#BtnGuardarUnidad span').filter({ hasText: 'Guardar' }).first().click();
    await page.waitForTimeout(4000);
    await expect(page.locator('#gridUnidades td').filter({ hasText: CODIGO }).first()).toBeAttached();
    await page.locator('#gridUnidades [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1).click();
    await page.locator('#txtUnidad_Descripcion .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');
    await escribir(page.locator('#txtUnidad_Descripcion .dx-texteditor-input'), DESCRIPCION_EDIT, { reemplazar: false });
    await page.locator('#txtUnidad_Codigo_DIAN .dx-lookup-field').first().click();
    await seleccionarOpcion(page, OPCION_CODIGO_DIAN_EDIT);
    await page.locator('#BtnGuardarUnidad div').filter({ hasText: 'Guardar' }).first().click();
        await eliminarRegistroDesdeGrid(page, '#gridUnidades');
        await cerrarPestana360(page);
        await cerrarSesion360(page);
}

test.describe('Prueba Unidades - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('Prueba Unidades CRUD Test Hgi360 - Test Hgi360', async ({ page }) => {
        await ejecutarPrueba(page, testAdminConfig, ingresarAplicacion);
    });
});

test.describe('Prueba Unidades - Hgi360 Admin', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(hgiAdminConfig.pagina);
    });

    test('Prueba Unidades CRUD - Hgi360 Admin', async ({ page }) => {
        await ejecutarPrueba(page, hgiAdminConfig, ingresarAplicacion);
    });
});
