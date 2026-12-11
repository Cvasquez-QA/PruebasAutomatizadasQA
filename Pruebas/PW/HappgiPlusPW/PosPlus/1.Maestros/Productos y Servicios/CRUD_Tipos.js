import {
    test,
    expect,
    abrirMaestros,
    cerrarPestana,
    cerrarSesion,
    eliminarRegistroSiExiste,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    escribir
} from '../../../../../../Funciones/HelpersHappgiPW.js';
import { testHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

const CODIGO = 'MiTipo123';
const DESCRIPCION = 'MiDescripcionTipo';
const NUEVA_DESCRIPCION = 'minuevadescripcion';

async function ejecutarPruebaTiposHappgi(page, config, ingresar) {
    await ingresar(page, config);
    await abrirMaestros(page, 'TIPOS');
    await eliminarRegistroSiExiste(page, '#gridTipos', CODIGO);
    await page.locator('#gridTipos .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#txtStrIdTipo'), CODIGO, {
        reemplazar: false
    });

    await escribir(page.locator('#txtTipo_Descripcion .dx-texteditor-input'), DESCRIPCION, {
        reemplazar: false
    });

    await page
        .locator('#BtnGuardarTipo span')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);

    await expect(
        page
            .locator('td')
            .filter({
                hasText: CODIGO
            })
            .first()
    ).toBeAttached();

    await page.locator('#gridTipos [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1).click();
    await page.locator('#txtTipo_Descripcion .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtTipo_Descripcion .dx-texteditor-input'), NUEVA_DESCRIPCION, {
        reemplazar: false
    });

    await page.locator('#txtMaestroTipo_Concepto .dx-lookup-field').first().click();

    await page
        .locator('.dx-item-content')
        .filter({
            hasText: '0 - GENERAL'
        })
        .first()
        .click();

    await page
        .locator('#BtnGuardarTipo div')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);
    await eliminarRegistroSiExiste(page, '#gridTipos', CODIGO);
    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba Tipos - Test Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiPosConfig.pagina);
    });

    test('Prueba Tipos Happgi CRUD - Test Happgi', async ({ page }) => {
        await ejecutarPruebaTiposHappgi(page, testHappgiPosConfig, ingresarAplicacion);
    });
});

test.describe('Prueba Tipos - MiHappgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiPosConfig.pagina);
    });

    test('Prueba Tipos Happgi CRUD - MiHappgi', async ({ page }) => {
        await ejecutarPruebaTiposHappgi(page, miHappgiPosConfig, ingresarAplicacionMiHappgi);
    });
});
