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

const CODIGO = 'MiZona123';
const DESCRIPCION = 'DescripcionMiZona';
const DESCRIPCION_EDIT = 'NuevaDescripcionZona';

async function ejecutarPrueba(page, config, ingresar) {
    await ingresar(page, config);
        await abrirMaestros360(page, 'Zonas', 'localizacion');
        await eliminarRegistroSiExiste(page, '#gridZonas', CODIGO);
        await page.locator('#gridZonas .dx-button-content').nth(1).click();
        await escribir(page.locator('#txtZona_Codigofocus'), CODIGO, { reemplazar: false });
        await escribir(page.locator('#txtZona_Descripcion .dx-texteditor-input'), DESCRIPCION, { reemplazar: false });
        await page.locator('#BtnActualizarZona div').filter({ hasText: 'Guardar' }).first().click();
        await page.waitForTimeout(4000);
        await expect(page.locator('#gridZonas td').filter({ hasText: CODIGO }).first()).toBeAttached();
        await page.locator('#gridZonas [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1).click();
        await page.locator('#txtZona_Descripcion .dx-texteditor-input').first().click();
        await page.keyboard.press('Control+A');
        await page.keyboard.press('Backspace');
        await escribir(page.locator('#txtZona_Descripcion .dx-texteditor-input'), DESCRIPCION_EDIT, { reemplazar: false });
        await page.locator('#BtnActualizarZona .dx-icon.dx-icon-save').first().click();
        await page.waitForTimeout(3000);
        await eliminarRegistroDesdeGrid(page, '#gridZonas');;
        await cerrarPestana360(page);
        await cerrarSesion360(page);
}

test.describe('Prueba Zonas - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('Prueba Zonas Test Hgi360 CRUD - Test Hgi360', async ({ page }) => {
        await ejecutarPrueba(page, testAdminConfig, ingresarAplicacion);
    });
});

test.describe('Prueba Zonas - Hgi360 Admin', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(hgiAdminConfig.pagina);
    });

    test('Prueba Zonas CRUD - Hgi360 Admin', async ({ page }) => {
        await ejecutarPrueba(page, hgiAdminConfig, ingresarAplicacion);
    });
});
