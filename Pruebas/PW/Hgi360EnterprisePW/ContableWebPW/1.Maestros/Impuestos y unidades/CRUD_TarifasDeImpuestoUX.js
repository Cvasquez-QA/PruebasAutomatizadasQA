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

const CODIGO = 'micodigo123';
const DESCRIPCION = 'midectaridaimpuyesto';
const PORCENTAJE = '333';
const DESCRIPCION_EDIT = 'minuevadesc';
const PORCENTAJE_EDIT = '12,2';

async function ejecutarPrueba(page, config, ingresar) {
    await ingresar(page, config);
        await abrirMaestros360(page, 'Tarifas de Impuesto', 'impuestos');
        await eliminarRegistroSiExiste(page, '#gridTarifasImpto1', CODIGO);
        await page.locator('#gridTarifasImpto1 .dx-icon.dx-icon-add').first().click();
        await escribir(page.locator('#txtIntIdCodigo'), CODIGO, { reemplazar: false });
        await escribir(page.locator('#txtTarifaImpto1_Descripcion .dx-texteditor-input'), DESCRIPCION, { reemplazar: false });
        await escribir(page.locator('#txtTarifaImpto1_Porcentaje .dx-texteditor-input'), PORCENTAJE, { reemplazar: false });
        await page.locator('#BtnGuardarTarifaImpto1 span').filter({ hasText: 'Guardar' }).first().click();
        await page.waitForTimeout(4000);
        await expect(page.locator('#gridTarifasImpto1 td').filter({ hasText: CODIGO }).first()).toBeAttached();
        await page.locator('#gridTarifasImpto1 [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1).click();
        await page.locator('#txtTarifaImpto1_Descripcion .dx-texteditor-input').first().click();
        await page.keyboard.press('Control+A');
        await page.keyboard.press('Backspace');
        await escribir(page.locator('#txtTarifaImpto1_Descripcion .dx-texteditor-input'), DESCRIPCION_EDIT, { reemplazar: false });
        await page.locator('#txtTarifaImpto1_Porcentaje .dx-texteditor-input').first().click();
        await page.keyboard.press('Control+A');
        await page.keyboard.press('Backspace');
        await escribir(page.locator('#txtTarifaImpto1_Porcentaje .dx-texteditor-input'), PORCENTAJE_EDIT, { reemplazar: false });
        await page.locator('#BtnGuardarTarifaImpto1 span').filter({ hasText: 'Guardar' }).first().click();
        await page.waitForTimeout(4000);
        await eliminarRegistroDesdeGrid(page, '#gridTarifasImpto1');;
        await cerrarPestana360(page);
        await cerrarSesion360(page);
}

test.describe('Prueba Tarifa de Impuesto - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('Prueba Tarifa de Impuesto Test Hgi360 - Test Hgi360', async ({ page }) => {
        await ejecutarPrueba(page, testAdminConfig, ingresarAplicacion);
    });
});

test.describe('Prueba Tarifa de Impuesto - Hgi360 Admin', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(hgiAdminConfig.pagina);
    });

    test('Prueba Tarifa de Impuesto - Hgi360 Admin', async ({ page }) => {
        await ejecutarPrueba(page, hgiAdminConfig, ingresarAplicacion);
    });
});
