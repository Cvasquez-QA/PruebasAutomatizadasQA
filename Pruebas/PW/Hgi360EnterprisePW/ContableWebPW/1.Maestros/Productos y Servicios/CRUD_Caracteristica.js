import { test, expect } from '@playwright/test';
import {
    filtrarPorInput,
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

const CODIGO = 'MiCaracteristica';
const DESCRIPCION = 'MIDESCRIPCION';
const DESCRIPCION_EDIT = 'MINUEVADESCRIPCION';
const LINEA = 'GENERAL';
const ITEM = '0';
const CARACTERISTICA = 'Característica 1';

/*
+++++++++++++++++++++++++++++++++++++++++++++
+++++++++++++++++++++++++++++++++++++++++++++
+++++++++++++++++++++++++++++++++++++++++++++
*/

async function ejecutarPruebaCaracteristica(page, config) {
    await ingresarAplicacion(page, config);
        await abrirMaestros360(page, 'Característica', 'productos');
        await eliminarRegistroSiExiste(page, '#gridCaracteristicas', CODIGO);
        await page.locator('#gridCaracteristicas .dx-icon.dx-icon-add').first().click();
        //Se comienza con la inserción de datos para la creación de el registro
        await escribir(page.locator('#txtCaracteristicas_StrIdCaracteristica'), CODIGO, { reemplazar: false });
        await escribir(page.locator('#txtCaracteristicas_StrDescripcion .dx-texteditor-input'), DESCRIPCION, { reemplazar: false });
        await page.locator('#txtCaracteristicas_StrLinea .dx-lookup-field').first().click();
        await filtrarPorInput(page).first().click();
    await seleccionarOpcion(page, LINEA);
    await page.locator('#txtCaracteristicas_IntCaracteristica .dx-lookup-field').first().click();
    await seleccionarOpcion(page, CARACTERISTICA);
    await page.locator('#BtnGuardarCaracteristicas div').filter({ hasText: 'Guardar' }).first().click();
    //El sistema NO permite guardar una Sector sin zona
    //Se valida la creación
    await page.waitForTimeout(3000);
    await expect(page.locator('#gridCaracteristicas td').filter({ hasText: CODIGO }).first()).toBeAttached();
    //Se edita el registro
    await page.locator('#gridCaracteristicas [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1).click();
    //Se comienza con la inserción de datos para la actualización de el registro
    await page.locator('#txtCaracteristicas_StrDescripcion .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');
    await escribir(page.locator('#txtCaracteristicas_StrDescripcion .dx-texteditor-input'), DESCRIPCION_EDIT, { reemplazar: false });
    await page.locator('#BtnGuardarCaracteristicas div').filter({ hasText: 'Guardar' }).first().click();
    //Se elimina el registro
    await page.waitForTimeout(4000);
        await eliminarRegistroDesdeGrid(page, '#gridCaracteristicas');
        await cerrarPestana360(page);
        await cerrarSesion360(page);
}

test.describe('CRUD_Caracteristica - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('Prueba CARACTERÍSTICA testerp CRUD - Test Hgi360', async ({ page }) => {
        await ejecutarPruebaCaracteristica(page, testAdminConfig);
    });
});

test.describe('CRUD_Caracteristica - Hgi360 Admin', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(hgiAdminConfig.pagina);
    });

    test('Prueba CARACTERÍSTICA Hgi360 Admin CRUD - Hgi360 Admin', async ({ page }) => {
        await ejecutarPruebaCaracteristica(page, hgiAdminConfig);
    });
});
