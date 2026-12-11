import { test } from '@playwright/test';
import {
    ingresarAplicacion,
    cerrarSesion360,
    cerrarPestana360,
    abrirHerramientas360,
    escribir
} from '../../../../../../Funciones/HelpersHgi360PW.js';
import { testAdminConfig, hgiAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

async function ejecutarPrueba(page, config) {
    await ingresarAplicacion(page, config);
    await abrirHerramientas360(page, 'Parámetros');
    await page.locator('#PanelParametrosGenerales a').filter({ hasText: 'Parámetros' }).first().click();
    await page.locator('#BtnEditar div').filter({ hasText: 'Editar' }).first().click();
    await page.waitForTimeout(1000);
    await page.locator('#TxtParametrosGenerales_Params_StrProductoParametro1 .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');
    await escribir(page.locator('#TxtParametrosGenerales_Params_StrProductoParametro1 .dx-texteditor-input'), 'Parametro1', { reemplazar: false });
    await page.locator('#TxtParametrosGenerales_Params_StrProductoParametro2 .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');
    await escribir(page.locator('#TxtParametrosGenerales_Params_StrProductoParametro2 .dx-texteditor-input'), 'Parametro2', { reemplazar: false });
    await page.locator('#TxtParametrosGenerales_Params_StrProductoParametro3 .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');
    await escribir(page.locator('#TxtParametrosGenerales_Params_StrProductoParametro3 .dx-texteditor-input'), 'Parametro3', { reemplazar: false });
    await page.locator('#TxtParametrosGenerales_Params_StrProductoParametro4 .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');
    await escribir(page.locator('#TxtParametrosGenerales_Params_StrProductoParametro4 .dx-texteditor-input'), 'Parametro4', { reemplazar: false });
    await page.locator('#TxtParametrosGenerales_Params_StrProductoParametro5 .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');
    await escribir(page.locator('#TxtParametrosGenerales_Params_StrProductoParametro5 .dx-texteditor-input'), 'Parametro5', { reemplazar: false });
    await page.locator('#TxtParametrosGenerales_Params_StrProductoParametro6 .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');
    await escribir(page.locator('#TxtParametrosGenerales_Params_StrProductoParametro6 .dx-texteditor-input'), 'Parametro6', { reemplazar: false });
    await page.locator('#BtnGuardar span').filter({ hasText: 'Guardar' }).first().click();
    await page.locator('button').filter({ hasText: 'Aceptar' }).first().click();
    await cerrarPestana360(page);
    await cerrarSesion360(page);
}

test.describe('Prueba ParametroProd1 - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('Prueba Config Parametros Productos - Test Hgi360', async ({ page }) => {
        await ejecutarPrueba(page, testAdminConfig);
    });
});

test.describe('Prueba ParametroProd1 - Hgi360 Admin', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(hgiAdminConfig.pagina);
    });

    test('Prueba Config Parametros Productos - Hgi360 Admin', async ({ page }) => {
        await ejecutarPrueba(page, hgiAdminConfig);
    });
});
