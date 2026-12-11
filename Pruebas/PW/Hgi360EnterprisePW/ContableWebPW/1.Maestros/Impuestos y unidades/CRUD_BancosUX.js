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

const CODIGO = 'codigo111';
const DESCRIPCION = 'midescripcion';
const CONSECUTIVO = '1212';
const OPCION_CUENTA_ACTIVO = 'ACTIVO';
const OPCION_TIPO_AHORROS = 'Ahorros';
const NUMERO_CUENTA = '24006124298';
const FILTRO_ENTIDAD_FIN = '07';
const OPCION_BANCOLOMBIA = '07 - BANCOLOMBIA';
const FILTRO_GENERAL = 'GENERAL';
const OPCION_GENERAL = '0 - GENERAL';
const FILTRO_CCOSTO = 'GENERAL';
const OPCION_FORMATO_BANCOLOMBIA = 'BancolombiaSAP';

async function ejecutarPrueba(page, config, ingresar) {
    await ingresar(page, config);
        await abrirMaestros360(page, 'Bancos', 'impuestos');
        await eliminarRegistroSiExiste(page, '#gridBancos', CODIGO);
        await page.locator('#gridBancos .dx-icon.dx-icon-add').first().click();
        await escribir(page.locator('#txtBancos_Codigofoco'), CODIGO, { reemplazar: false });
        await escribir(page.locator('#txtBancos_Descripcion .dx-texteditor-input'), DESCRIPCION, { reemplazar: false });
        await page.locator('#BtnActualizarBanco span').filter({ hasText: 'Guardar' }).first().click();
        await page.waitForTimeout(2000);
        await expect(page.locator('#gridBancos td').filter({ hasText: CODIGO }).first()).toBeAttached();
        await page.locator('#gridBancos [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1).click();
        await page.locator('#txtBancos_Consecutivo .dx-texteditor-input').first().click();
        await page.keyboard.press('Control+A');
        await page.keyboard.press('Backspace');
        await escribir(page.locator('#txtBancos_Consecutivo .dx-texteditor-input'), CONSECUTIVO, { reemplazar: false });
        await page.locator('#txtBancos_AutoIncremento span').filter({ hasText: 'AutoIncremento' }).first().click();
        await page.locator('#txtMaestroBancos_CuentaPCGA div').first().click();
    await seleccionarOpcion(page, OPCION_CUENTA_ACTIVO);
    await page.locator('#txtMaestroBancos_CuentaNIIF div').first().click();
    await seleccionarOpcion(page, OPCION_CUENTA_ACTIVO);
    await page.locator('#txtBancos_Tipo div').first().click();
    await seleccionarOpcion(page, OPCION_TIPO_AHORROS);
    await page.locator('#txtBancos_NroCuenta .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');
    await escribir(page.locator('#txtBancos_NroCuenta .dx-texteditor-input'), NUMERO_CUENTA, { reemplazar: false });
    await page.locator('#txtMaestroBancos_EntidadFin .dx-lookup-field').first().click();
    
        await filtrarPor(page, FILTRO_ENTIDAD_FIN);
            await seleccionarOpcion(page, OPCION_BANCOLOMBIA);
    await page.locator('#txtMaestroBancos_Tercero .dx-lookup-field').first().click();
    
        await filtrarPor(page, FILTRO_GENERAL);
            await seleccionarOpcion(page, OPCION_GENERAL);
    await page.locator('#txtBancos_Formato .dx-lookup-field').first().click();
    await seleccionarOpcion(page, OPCION_FORMATO_BANCOLOMBIA);
    await page.locator('#txtMaestroBancos_CCosto .dx-lookup-field').first().click();
    
        await filtrarPor(page, FILTRO_CCOSTO);
        await page.waitForTimeout(2000);
        await seleccionarOpcion(page, OPCION_GENERAL);
    await page.locator('#txtBancos_Red .dx-radiobutton-icon').nth(1).click();
    await page.locator('#BtnActualizarBanco span').filter({ hasText: 'Guardar' }).first().click();
    await page.waitForTimeout(3000);
        await eliminarRegistroDesdeGrid(page, '#gridBancos');
        await cerrarPestana360(page);
        await cerrarSesion360(page);
}

test.describe('Prueba Banco - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('Prueba Banco CRUD hgi360 test - Test Hgi360', async ({ page }) => {
        await ejecutarPrueba(page, testAdminConfig, ingresarAplicacion);
    });
});

test.describe('Prueba Banco - Hgi360 Admin', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(hgiAdminConfig.pagina);
    });

    test('Prueba Banco CRUD hgi360 - Hgi360 Admin', async ({ page }) => {
        await ejecutarPrueba(page, hgiAdminConfig, ingresarAplicacion);
    });
});
