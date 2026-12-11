import {
    test,
    expect,
    abrirMaestros,
    cerrarPestana,
    cerrarSesion,
    eliminarRegistroSiExiste,
    ingresarAplicacion,
    eliminarRegistroDesdeGrid,
    ingresarAplicacionMiHappgi,
    escribir
} from '../../../../../../Funciones/HelpersHappgiPW.js';
import { testHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
const CODIGO = 'codUni';

async function ejecutarPruebaUnidadesTesthappgi(page, config, ingresar) {
    await ingresar(page, config);
    await abrirMaestros(page, 'UNIDADES');
    await eliminarRegistroSiExiste(page, '#gridUnidades', CODIGO);
    await page.locator('#gridUnidades .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#txtStrIdUnidad'), CODIGO, {
        reemplazar: false
    });

    await escribir(page.locator('#txtUnidad_Descripcion .dx-texteditor-input'), 'midescunidad', {
        reemplazar: false
    });

    await page.locator('#txtUnidad_Codigo_DIAN .dx-lookup-field').first().click();

    await page
        .locator('div')
        .filter({
            hasText: '91 - alimenta'
        })
        .nth(9)
        .click();

    await page
        .locator('#BtnGuardarUnidad span')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(4000);

    await expect(
        page
            .locator('#gridUnidades td')
            .filter({
                hasText: CODIGO
            })
            .first()
    ).toBeAttached();

    await page.locator('#gridUnidades [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1).click();

    await page.locator('#txtUnidad_Descripcion .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtUnidad_Descripcion .dx-texteditor-input'), 'minuevadescunidad', {
        reemplazar: false
    });

    await page.locator('#txtUnidad_Codigo_DIAN .dx-lookup-field').first().click();

    await page
        .locator('div')
        .filter({
            hasText: 'A1 - 15 calorías C'
        })
        .nth(9)
        .click();

    await page
        .locator('#BtnGuardarUnidad div')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await eliminarRegistroDesdeGrid(page, '#gridUnidades');
    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba - Test Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiPosConfig.pagina);
    });

    test('Prueba Unidades CRUD testHappgi - Test Happgi', async ({ page }) => {
        await ejecutarPruebaUnidadesTesthappgi(page, testHappgiPosConfig, ingresarAplicacion);
    });
});

test.describe('Prueba - MiHappgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiPosConfig.pagina);
    });

    test('Prueba Unidades CRUD testHappgi - MiHappgi', async ({ page }) => {
        await ejecutarPruebaUnidadesTesthappgi(page, miHappgiPosConfig, ingresarAplicacionMiHappgi);
    });
});
