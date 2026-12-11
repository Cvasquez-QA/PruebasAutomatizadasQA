import {
    test,
    expect,
    abrirMaestros,
    cerrarPestana,
    cerrarSesion,
    ingresarAplicacion,
    eliminarRegistroDesdeGrid,
    ingresarAplicacionMiHappgi,
    escribir,
    existe
} from '../../../../../Funciones/HelpersHappgiPW.js';
import { testHappgiPosConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';
const CODIGO = 'pruebaCodigoTalla';

async function ejecutarPruebaTallas(page, config, ingresar) {
    await ingresar(page, config);
    await abrirMaestros(page, 'TALLAS')
        //Se valida si está creado el registro y en caso de que si, lo elimina
        .typeText('#gridTallas .dx-texteditor-input', CODIGO)
        .wait(2000);
    if (
        await existe(
            page.locator('#gridTallas td').filter({
                hasText: CODIGO
            })
        )
    ) {
        await eliminarRegistroDesdeGrid(page, '#gridTallas');
    }
    await page.locator('#gridTallas .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#txtTallas_StrIdTalla'), CODIGO, {
        reemplazar: false
    });

    await escribir(page.locator('#txtTallas_StrDescripcion .dx-texteditor-input'), 'descTalla', {
        reemplazar: false
    });

    await escribir(page.locator('#txtTallas_IntOrden .dx-texteditor-input'), '87', {
        reemplazar: false
    });

    await page.locator('#BtnGuardarTallas .dx-icon.dx-icon-save').first().click();

    await expect(
        page
            .locator('#gridTallas td')
            .filter({
                hasText: '87'
            })
            .first(),
        'no se encontro el registro creado'
    ).toBeAttached();

    await page.locator('#gridTallas [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1).click();

    await page.locator('#txtTallas_StrDescripcion').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtTallas_StrDescripcion'), 'nuevaDescTalla', {
        reemplazar: false
    });

    await page.locator('#txtTallas_IntOrden .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtTallas_IntOrden .dx-texteditor-input'), '5', {
        reemplazar: false
    });

    await page.locator('#BtnGuardarTallas .dx-icon.dx-icon-save').first().click();

    await expect(
        page
            .locator('#gridTallas td')
            .filter({
                hasText: 'nuevaDescTalla'
            })
            .first(),
        'no se encontro el registro actualizado'
    ).toBeAttached();

    await eliminarRegistroDesdeGrid(page, '#gridTallas');
    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba - Test Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiPosConfig.pagina);
    });

    test('Prueba CRUD Tallas - Test Happgi', async ({ page }) => {
        await ejecutarPruebaTallas(page, testHappgiPosConfig, ingresarAplicacion);
    });
});

test.describe('Prueba - MiHappgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiPosConfig.pagina);
    });

    test('Prueba CRUD Tallas - MiHappgi', async ({ page }) => {
        await ejecutarPruebaTallas(page, miHappgiPosConfig, ingresarAplicacionMiHappgi);
    });
});
