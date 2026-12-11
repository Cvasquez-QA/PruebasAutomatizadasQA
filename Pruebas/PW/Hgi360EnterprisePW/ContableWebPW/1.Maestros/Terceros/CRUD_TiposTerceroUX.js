import { test, expect } from '@playwright/test';
import {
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

const CODIGO = 'PruebaCodigoTipoTerc';
const DESCRIPCION = 'descTipoTercero';
const DESCRIPCION_EDIT = 'NuevaDescripciónTipoTerceros';
const PRECIO_1 = '1 - Precio 1';

async function ejecutarPrueba(page, config, ingresar) {
    await ingresar(page, config);
        await abrirMaestros360(page, 'Tipos Tercero', 'terceros');
        await eliminarRegistroSiExiste(page, '#gridTiposTerceros', CODIGO);
        await page.locator('#gridTiposTerceros .dx-button-content').nth(1).click();
        await escribir(page.locator('#txtIntIdTipoTercerofoco'), CODIGO, { reemplazar: false });
        await escribir(page.locator('#txtTipoTerceros_Descripcion .dx-texteditor-input'), DESCRIPCION, { reemplazar: false });
        await page.locator('#BtnGuardarTipoTerceros div').filter({ hasText: 'Guardar' }).first().click();
        await page.waitForTimeout(2000);
        await expect(page.locator('#gridTiposTerceros td').filter({ hasText: CODIGO }).first()).toBeAttached();
        await page.locator('#gridTiposTerceros [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1).click();
        await page.locator('#txtTipoTerceros_Descripcion .dx-texteditor-input').first().click();
        await page.keyboard.press('Control+A');
        await page.keyboard.press('Backspace');
        await escribir(page.locator('#txtTipoTerceros_Descripcion .dx-texteditor-input'), DESCRIPCION_EDIT, { reemplazar: false });
        await page.locator('#txtTiposTerceros_IntPrecio .dx-lookup-field').first().click();
    await seleccionarOpcion(page, PRECIO_1);
    await page.locator('#BtnGuardarTipoTerceros span').filter({ hasText: 'Guardar' }).first().click();
    await page.waitForTimeout(2000);
        await eliminarRegistroDesdeGrid(page, '#gridTiposTerceros');
        await cerrarPestana360(page);
        await cerrarSesion360(page);
}

test.describe('Prueba Tipo Terceros - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('Prueba Tipo Tercero Test Hgi360 - Test Hgi360', async ({ page }) => {
        await ejecutarPrueba(page, testAdminConfig, ingresarAplicacion);
    });
});

test.describe('Prueba Tipo Terceros - Hgi360 Admin', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(hgiAdminConfig.pagina);
    });

    test('Prueba Tipo Tercero - Hgi360 Admin', async ({ page }) => {
        await ejecutarPrueba(page, hgiAdminConfig, ingresarAplicacion);
    });
});
