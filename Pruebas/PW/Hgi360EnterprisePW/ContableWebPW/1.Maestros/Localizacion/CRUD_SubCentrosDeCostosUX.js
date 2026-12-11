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

const CODIGO = 'MiSubCC';
const DESCRIPCION = 'MIDESCRIPCION';
const DESCRIPCION_EDIT = 'MINUEVADESCRIPCION';

async function ejecutarPrueba(page, config, ingresar) {
    await ingresar(page, config);
        await abrirMaestros360(page, 'SubCentro de Costo', 'localizacion');
        await eliminarRegistroSiExiste(page, '#gridSubCentrosCostos', CODIGO);
        await page.locator('#gridSubCentrosCostos .dx-icon.dx-icon-add').first().click();
        await escribir(page.locator('#txtSubCentroCosto_Codigofocus'), CODIGO, { reemplazar: false });
        await escribir(page.locator('#txtSubCentroCosto_Descripcion .dx-texteditor-input'), DESCRIPCION, { reemplazar: false });
        await page.locator('#txtSubCentroCosto_Estado .dx-checkbox-icon').first().click();
        await page.locator('#BtnActualizarSubCentroCosto span').filter({ hasText: 'Guardar' }).first().click();
        await page.waitForTimeout(3000);
        await expect(page.locator('#gridSubCentrosCostos td').filter({ hasText: CODIGO }).first()).toBeAttached();
        await page.locator('#gridSubCentrosCostos [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1).click();
        await page.locator('#txtSubCentroCosto_Descripcion .dx-texteditor-input').first().click();
        await page.keyboard.press('Control+A');
        await page.keyboard.press('Backspace');
        await escribir(page.locator('#txtSubCentroCosto_Descripcion .dx-texteditor-input'), DESCRIPCION_EDIT, { reemplazar: false });
        await page.locator('#BtnActualizarSubCentroCosto div').filter({ hasText: 'Guardar' }).first().click();
        await page.waitForTimeout(4000);
        await eliminarRegistroDesdeGrid(page, '#gridSubCentrosCostos');;
        await cerrarPestana360(page);
        await cerrarSesion360(page);
}

test.describe('Prueba SUBCENTROS DE COSTO - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('Prueba SUBCENTROS DE COSTO Test Hgi360 CRUD - Test Hgi360', async ({ page }) => {
        await ejecutarPrueba(page, testAdminConfig, ingresarAplicacion);
    });
});

test.describe('Prueba SUBCENTROS DE COSTO - Hgi360 Admin', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(hgiAdminConfig.pagina);
    });

    test('Prueba SUBCENTROS DE COSTO CRUD - Hgi360 Admin', async ({ page }) => {
        await ejecutarPrueba(page, hgiAdminConfig, ingresarAplicacion);
    });
});
