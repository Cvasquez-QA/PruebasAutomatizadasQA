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

const CODIGO = 'pruebaCodigoActividadEco';
const DESCRIPCION = 'descActividadEco';
const DESCRIPCION_EDIT = 'nuevaDescActividadEco';

async function ejecutarPrueba(page, config, ingresar) {
    await ingresar(page, config);
        await abrirMaestros360(page, 'Actividades Eco', 'terceros');
        await eliminarRegistroSiExiste(page, '#gridActividadesEconomicas', CODIGO);
        await page.locator('#gridActividadesEconomicas .dx-icon.dx-icon-add').first().click();
        await escribir(page.locator('#txtStrIdActividadEco'), CODIGO, { reemplazar: false });
        await escribir(page.locator('#txtActividadEconomica_Descripcion'), DESCRIPCION, { reemplazar: false });
        await page.locator('#BtnGuardarActividadEconomica span').filter({ hasText: 'Guardar' }).first().click();
        await page.waitForTimeout(3000);
        await expect(page.locator('#gridActividadesEconomicas td').filter({ hasText: CODIGO }).first()).toBeAttached();
        await page.locator('#gridActividadesEconomicas [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1).click();
        await page.locator('#txtActividadEconomica_Descripcion').first().click();
        await page.keyboard.press('Control+A');
        await page.keyboard.press('Backspace');
        await escribir(page.locator('#txtActividadEconomica_Descripcion .dx-texteditor-input'), DESCRIPCION_EDIT, { reemplazar: false });
        await page.locator('#BtnGuardarActividadEconomica span').filter({ hasText: 'Guardar' }).first().click();
        await page.waitForTimeout(4000);
        await eliminarRegistroDesdeGrid(page, '#gridActividadesEconomicas');;
        await cerrarPestana360(page);
        await cerrarSesion360(page);
}

test.describe('Prueba ActividadesEco - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('Prueba CRUD ActividadesEco Test Hgi360 - Test Hgi360', async ({ page }) => {
        await ejecutarPrueba(page, testAdminConfig, ingresarAplicacion);
    });
});

test.describe('Prueba ActividadesEco - Hgi360 Admin', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(hgiAdminConfig.pagina);
    });

    test('Prueba CRUD ActividadesEco - Hgi360 Admin', async ({ page }) => {
        await ejecutarPrueba(page, hgiAdminConfig, ingresarAplicacion);
    });
});
