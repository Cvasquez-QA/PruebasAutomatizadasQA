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

const CODIGO = '3276';
const DESCRIPCION = 'MiDescripcionFormadepago';
const OPCION_GRUPO_BONO = 'Bono';
const OPCION_FORMA_PAGO_DIAN = 'Bonos';
const OPCION_BANCO_GENERAL = 'GENERAL';
const DESCRIPCION_EDIT = 'minuevadescripcionformadepago';
const OPCION_BANCO_GENERAL_EDIT = 'GENERAL';

async function ejecutarPrueba(page, config, ingresar) {
    await ingresar(page, config);
        await abrirMaestros360(page, 'Formas de Pago', 'impuestos');
        await eliminarRegistroSiExiste(page, '#gridFormasPago', CODIGO);
        await page.locator('#gridFormasPago .dx-button-content').nth(1).click();
        await page.waitForTimeout(2000);
        await escribir(page.locator('#txtIntIdFormaPago'), CODIGO, { reemplazar: false });
        await escribir(page.locator('#txtFormaPago_Descripcion .dx-texteditor-input'), DESCRIPCION, { reemplazar: false });
        await page.locator('#txtFormaPago_Grupo .dx-lookup-field').first().click();
    await seleccionarOpcion(page, OPCION_GRUPO_BONO);
    await page.locator('#txt_lista_FormaPagoFPagoDian .dx-lookup-field').first().click();
    await seleccionarOpcion(page, OPCION_FORMA_PAGO_DIAN);
    await page.locator('#FormasPago_Banco .dx-lookup-field').first().click();
    await seleccionarOpcion(page, OPCION_BANCO_GENERAL);
    await page.locator('#BtnGuardarFormaPago span').filter({ hasText: 'Guardar' }).first().click();
    await page.waitForTimeout(3000);
    await expect(page.locator('#gridFormasPago td').filter({ hasText: CODIGO }).first()).toBeAttached();
    await page.locator('#gridFormasPago [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1).click();
    await page.locator('#txtFormaPago_Descripcion .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');
    await escribir(page.locator('#txtFormaPago_Descripcion .dx-texteditor-input'), DESCRIPCION_EDIT, { reemplazar: false });
    await page.locator('#txtFormaPago_Consulta .dx-checkbox-icon').first().click();
    await page.locator('#FormasPago_Banco .dx-lookup-field').first().click();
    await seleccionarOpcion(page, OPCION_BANCO_GENERAL_EDIT);
    await page.locator('#BtnGuardarFormaPago div').filter({ hasText: 'Guardar' }).first().click();
    await page.waitForTimeout(2000);
        await eliminarRegistroDesdeGrid(page, '#gridFormasPago');
        await cerrarPestana360(page);
        await cerrarSesion360(page);
}

test.describe('Prueba Formas de Pago - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('Prueba Formas de Pago Test Hgi360 CRUD - Test Hgi360', async ({ page }) => {
        await ejecutarPrueba(page, testAdminConfig, ingresarAplicacion);
    });
});

test.describe('Prueba Formas de Pago - Hgi360 Admin', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(hgiAdminConfig.pagina);
    });

    test('Prueba Formas de Pago CRUD - Hgi360 Admin', async ({ page }) => {
        await ejecutarPrueba(page, hgiAdminConfig, ingresarAplicacion);
    });
});
