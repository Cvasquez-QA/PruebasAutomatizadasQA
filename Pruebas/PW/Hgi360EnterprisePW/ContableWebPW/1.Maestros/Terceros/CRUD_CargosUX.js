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

const CODIGO = 'MiCargos';
const NOMBRE = 'NombreCargo';
const FUNCIONES = 'FUNCIONESCARGO';
const PERFIL = 'PerfilCargo';
const NOMBRE_EDIT = 'Cargo Pérez';

/*
+++++++++++++++++++++++++++++++++++++++++++++
+++++++++++++++++++++++++++++++++++++++++++++
+++++++++++++++++++++++++++++++++++++++++++++
*/

async function ejecutarPruebaCargos1(page, config) {
    await ingresarAplicacion(page, config);
        await abrirMaestros360(page, 'Cargos', 'terceros');
        await eliminarRegistroSiExiste(page, '#gridCargos', CODIGO);
        await page.locator('#gridCargos .dx-icon.dx-icon-add').first().click();
        //Se comienza con la inserción de datos para la creación del Cargo
        await escribir(page.locator('#Cargos_StrIdCargo'), CODIGO, { reemplazar: false });
        await escribir(page.locator('#txtCargos_StrNombre .dx-texteditor-input'), NOMBRE, { reemplazar: false });
        await escribir(page.locator('#txtCargos_TxtFunciones .dx-texteditor-input'), FUNCIONES, { reemplazar: false });
        await escribir(page.locator('#txtCargos_TxtPerfil .dx-texteditor-input'), PERFIL, { reemplazar: false });
        await page.locator('#BtnGuardarCargos div').filter({ hasText: 'Guardar' }).first().click();
        //Se valida su creación
        await page.waitForTimeout(3000);
        await expect(page.locator('#gridCargos td').filter({ hasText: CODIGO }).first()).toBeAttached();
        //Se edita el Cargo
        await page.locator('#gridCargos [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1).click();
        await page.locator('#txtCargos_StrNombre .dx-texteditor-input').first().click();
        await page.keyboard.press('Backspace');
        await page.keyboard.press('Control+A');
        await escribir(page.locator('#txtCargos_StrNombre .dx-texteditor-input'), NOMBRE_EDIT, { reemplazar: false });
        await page.locator('#BtnGuardarCargos span').filter({ hasText: 'Guardar' }).first().click();
        //Se elimina el Cargo
        await page.waitForTimeout(4000);
        await eliminarRegistroDesdeGrid(page, '#gridCargos');
        await cerrarPestana360(page);
        await cerrarSesion360(page);
}

async function ejecutarPruebaCargos2(page, config) {
    await ingresarAplicacion(page, config);
        await abrirMaestros360(page, 'Cargos', 'terceros');
        await eliminarRegistroSiExiste(page, '#gridCargos', CODIGO);
        await page.locator('#gridCargos .dx-icon.dx-icon-add').first().click();
        //Se comienza con la inserción de datos para la creación del Cargo
        await escribir(page.locator('#Cargos_StrIdCargo'), CODIGO, { reemplazar: false });
        await escribir(page.locator('#txtCargos_StrNombre .dx-texteditor-input'), NOMBRE, { reemplazar: false });
        await escribir(page.locator('#txtCargos_TxtFunciones .dx-texteditor-input'), FUNCIONES, { reemplazar: false });
        await escribir(page.locator('#txtCargos_TxtPerfil .dx-texteditor-input'), PERFIL, { reemplazar: false });
        await page.locator('#BtnGuardarCargos div').filter({ hasText: 'Guardar' }).first().click();
        //El sistema permite guardar un Cargo sin ReporteA
        //Se valida su creación
        await page.waitForTimeout(3000);
        await expect(page.locator('#gridCargos td').filter({ hasText: CODIGO }).first()).toBeAttached();
        //Se edita el Cargo
        await page.locator('#gridCargos [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1).click();
        await page.locator('#txtCargos_StrNombre .dx-texteditor-input').first().click();
        await page.keyboard.press('Backspace');
        await page.keyboard.press('Control+A');
        await escribir(page.locator('#txtCargos_StrNombre .dx-texteditor-input'), NOMBRE_EDIT, { reemplazar: false });
        await page.locator('#BtnGuardarCargos span').filter({ hasText: 'Guardar' }).first().click();
        //Se elimina el Cargo
        await page.waitForTimeout(4000);
        await eliminarRegistroDesdeGrid(page, '#gridCargos');
        await cerrarPestana360(page);
        await cerrarSesion360(page);
}

test.describe('CRUD_CargosUX - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('Prueba CRUD Cargo testerp - Test Hgi360', async ({ page }) => {
        await ejecutarPruebaCargos1(page, testAdminConfig);
    });

    test('Prueba CRUD Cargo mierp - Test Hgi360', async ({ page }) => {
        await ejecutarPruebaCargos2(page, testAdminConfig);
    });
});

test.describe('CRUD_CargosUX - Hgi360 Admin', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(hgiAdminConfig.pagina);
    });

    test('Prueba CRUD Cargo Hgi360 Admin - Hgi360 Admin', async ({ page }) => {
        await ejecutarPruebaCargos1(page, hgiAdminConfig);
    });

    test('Prueba CRUD Cargo mierp - Hgi360 Admin', async ({ page }) => {
        await ejecutarPruebaCargos2(page, hgiAdminConfig);
    });
});
