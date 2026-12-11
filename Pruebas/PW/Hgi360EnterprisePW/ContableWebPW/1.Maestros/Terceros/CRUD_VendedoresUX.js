import { test, expect } from '@playwright/test';
import {
    filtrarPor,
    seleccionarOpcion,
    ingresarAplicacion,
    abrirMaestros360,
    eliminarRegistroSiExiste,
    cerrarSesion360,
    cerrarPestana360,
    eliminarRegistroDesdeGrid,
    escribir
} from '../../../../../../Funciones/HelpersHgi360PW.js';
import { testAdminConfig, hgiAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

const CODIGO = 'MICODIGO123VENDEDOR';
const NOMBRE = 'VENDEDORCITO';
const NOMBRE_EDIT = 'Vendedor Pérez';
const FILTRO_GENERAL = 'General';
const OPCION_GENERAL = '0 - GENERAL';

async function ejecutarPrueba(page, config, ingresar) {
    await ingresar(page, config);
        await abrirMaestros360(page, 'Vendedores', 'terceros');
        await eliminarRegistroSiExiste(page, '#gridVendedores', CODIGO);
        await page.locator('#gridVendedores .dx-icon.dx-icon-add').first().click();
        await escribir(page.locator('#txtVendedor_Codigo'), CODIGO, { reemplazar: false });
        await escribir(page.locator('#txtVendedores_Nombre .dx-texteditor-input'), NOMBRE, { reemplazar: false });
        await page.locator('#txtVendedores_ReporteA .dx-lookup-field').first().click();
    
        await filtrarPor(page, FILTRO_GENERAL);
        await page.waitForTimeout(2000);
    await seleccionarOpcion(page, OPCION_GENERAL);
    await page.locator('#txtVendedores_Sucursal .dx-lookup-field').first().click();
    
        await filtrarPor(page, FILTRO_GENERAL);
        await page.waitForTimeout(2000);
    await seleccionarOpcion(page, OPCION_GENERAL);
    await page.locator('#txtVendedores_Activo .dx-checkbox-icon').first().click();
    await page.locator('#BtnGuardarVendedor div').filter({ hasText: 'Guardar' }).first().click();
    await page.waitForTimeout(3000);
    await expect(page.locator('#gridVendedores td').filter({ hasText: CODIGO }).first()).toBeAttached();
    await page.locator('#gridVendedores [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1).click();
    await page.locator('#txtVendedores_Nombre .dx-texteditor-input').first().click();
    await page.keyboard.press('Backspace');
    await page.keyboard.press('Control+A');
    await escribir(page.locator('#txtVendedores_Nombre .dx-texteditor-input'), NOMBRE_EDIT, { reemplazar: false });
    await page.locator('#BtnGuardarVendedor span').filter({ hasText: 'Guardar' }).first().click();
    await page.waitForTimeout(4000);
        await eliminarRegistroDesdeGrid(page, '#gridVendedores');
        await cerrarPestana360(page);
        await cerrarSesion360(page);
}

test.describe('Prueba Vendedores - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('Prueba CRUD Vendedor Test Hgi360 - Test Hgi360', async ({ page }) => {
        await ejecutarPrueba(page, testAdminConfig, ingresarAplicacion);
    });
});

test.describe('Prueba Vendedores - Hgi360 Admin', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(hgiAdminConfig.pagina);
    });

    test('Prueba CRUD Vendedor - Hgi360 Admin', async ({ page }) => {
        await ejecutarPrueba(page, hgiAdminConfig, ingresarAplicacion);
    });
});
