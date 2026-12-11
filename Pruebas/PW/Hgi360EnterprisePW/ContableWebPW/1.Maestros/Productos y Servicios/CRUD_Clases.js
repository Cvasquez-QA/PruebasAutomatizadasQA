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

const CODIGO = 'miClase123';
const DESCRIPCION = 'MiDescripcionClase';
const DESCRIPCION_EDIT = 'MiNuevaDescripciónClase';
const TIPO = '2 - Productos';
const CONCEPTO = '0 - GENERAL';
const CONCEPTO_FILTRO = 'GENERAL';

async function ejecutarPrueba(page, config, ingresar) {
    await ingresar(page, config);
        await abrirMaestros360(page, 'Clases', 'productos');
        await eliminarRegistroSiExiste(page, '#gridClases', CODIGO);
        await page.locator('#gridClases .dx-icon.dx-icon-add').first().click();
        await escribir(page.locator('#txtStrIdClase .dx-texteditor-input'), CODIGO, { reemplazar: false });
        await page.locator('#txtClase_Descripcion .dx-texteditor-input').first().click();
        await escribir(page.locator('#txtClase_Descripcion .dx-texteditor-input'), DESCRIPCION, { reemplazar: false });
        await page.locator('#txtClases_IntTipo .dx-lookup-field').first().click();
    await seleccionarOpcion(page, TIPO);
    await page.locator('#BtnActualizarClases span').filter({ hasText: 'Guardar' }).first().click();
    await page.waitForTimeout(2000);
    await expect(page.locator('td').filter({ hasText: CODIGO }).first(), 'no se encuentra la clase').toBeAttached();
    await page.waitForTimeout(2000);
    await page.locator('#gridClases [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1).click();
    await page.locator('#txtClase_Descripcion .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');
    await escribir(page.locator('#txtClase_Descripcion .dx-texteditor-input'), DESCRIPCION_EDIT, { reemplazar: false });
    await page.locator('#txtClases_StrConcepto .dx-lookup-field').first().click();
    
        await filtrarPor(page, CONCEPTO_FILTRO);
            await seleccionarOpcion(page, CONCEPTO);
    await page.locator('#BtnActualizarClases span').filter({ hasText: 'Guardar' }).first().click();
    await page.waitForTimeout(2000);
        await eliminarRegistroDesdeGrid(page, '#gridClases');
        await cerrarPestana360(page);
        await cerrarSesion360(page);
}

test.describe('Prueba Clases - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('Prueba Clases Completo Test Hgi360 - Test Hgi360', async ({ page }) => {
        await ejecutarPrueba(page, testAdminConfig, ingresarAplicacion);
    });
});

test.describe('Prueba Clases - Hgi360 Admin', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(hgiAdminConfig.pagina);
    });

    test('Prueba Clases Completo - Hgi360 Admin', async ({ page }) => {
        await ejecutarPrueba(page, hgiAdminConfig, ingresarAplicacion);
    });
});
