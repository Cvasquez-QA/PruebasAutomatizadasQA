import { test, expect } from '@playwright/test';
import {
    ingresarAplicacion,
    abrirMaestros360,
    eliminarRegistroSiExiste,
    cerrarSesion360,
    cerrarPestana360,
    eliminarRegistroDesdeGrid,
    seleccionarOpcion,
    filtrarPor,
    escribir
} from '../../../../../../Funciones/HelpersHgi360PW.js';
import { testAdminConfig, hgiAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

const CODIGO = 'MiGrupo123';
const DESCRIPCION = 'MiDescripciónGrupo';
const DESCRIPCION_EDIT = 'MiNuevaDescripciónGrupo';

async function ejecutarPrueba(page, config, ingresar) {
    await ingresar(page, config);
        await abrirMaestros360(page, 'Grupos', 'productos');
        await eliminarRegistroSiExiste(page, '#gridGrupos', CODIGO);
        await page.locator('#gridGrupos .dx-icon.dx-icon-add').first().click();
        await escribir(page.locator('#txtStrIdGrupo'), CODIGO, { reemplazar: false });
        await escribir(page.locator('#txtGrupo_Descripcion .dx-texteditor-input'), DESCRIPCION, { reemplazar: false });
        await page.locator('#txtGrupo_Producto .dx-lookup-field').first().click();
await page
await filtrarPor(page, 'GENERAL')
await seleccionarOpcion(page, 'GENERAL')
await page.locator('#txtGrupo_TipoGrupo .dx-texteditor-input').first().click();
await page.keyboard.press('Backspace');
await page.keyboard.press('Control+A');
await escribir(page.locator('#txtGrupo_TipoGrupo .dx-texteditor-input'), '2', { reemplazar: false });
await page.locator('#txtGrupo_StrConcepto .dx-lookup-field').first().click();
await filtrarPor(page, 'GENERAL')
await seleccionarOpcion(page, 'GENERAL')
await page.locator('#txtGrupo_IntPrioridad .dx-texteditor-input').first().click();
await page.keyboard.press('Control+A');
await page.keyboard.press('Backspace');  
await escribir(page.locator('#txtGrupo_IntPrioridad .dx-texteditor-input'), '10', { reemplazar: false });
await page.locator('#BtnGuardarGrupos span').filter({ hasText: 'Guardar' }).first().click();
await page.waitForTimeout(2000);
await expect(page.locator('td').filter({ hasText: CODIGO }).first()).toBeAttached();
await page.locator('#gridGrupos [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1).click();
await page.locator('#txtGrupo_Descripcion .dx-texteditor-input').first().click();
await page.keyboard.press('Control+A');
await page.keyboard.press('Backspace');
await escribir(page.locator('#txtGrupo_Descripcion .dx-texteditor-input'), DESCRIPCION_EDIT, { reemplazar: false });
await page.locator('#BtnGuardarGrupos div').filter({ hasText: 'Guardar' }).first().click();
await page.waitForTimeout(3000);
        await eliminarRegistroDesdeGrid(page, '#gridGrupos');;
        await cerrarPestana360(page);
        await cerrarSesion360(page);
}

test.describe('Prueba Grupos - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('Prueba CRUD Grupos Test Hgi360 - Test Hgi360', async ({ page }) => {
        await ejecutarPrueba(page, testAdminConfig, ingresarAplicacion);
    });
});

test.describe('Prueba Grupos - Hgi360 Admin', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(hgiAdminConfig.pagina);
    });

    test('Prueba CRUD Grupos - Hgi360 Admin', async ({ page }) => {
        await ejecutarPrueba(page, hgiAdminConfig, ingresarAplicacion);
    });
});