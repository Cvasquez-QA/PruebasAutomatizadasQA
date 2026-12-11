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

const CODIGO = 'miClase123';
const DESCRIPCION = 'MiDescripcionClase';
const NUEVA_DESCRIPCION = 'MiNuevaDescripciónClase';

async function ejecutarPruebaClasesHappgi(page, config, ingresar) {
    await ingresar(page, config);
    await abrirMaestros(page, 'CLASES');
    await eliminarRegistroSiExiste(page, '#gridClases', CODIGO);
    await page.locator('#gridClases .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#txtStrIdClase .dx-texteditor-input'), CODIGO, {
        reemplazar: false
    });

    await page.locator('#txtClase_Descripcion .dx-texteditor-input').first().click();

    await escribir(page.locator('#txtClase_Descripcion .dx-texteditor-input'), DESCRIPCION, {
        reemplazar: false
    });

    await page.locator('#txtClases_IntTipo .dx-lookup-field').first().click();

    await page
        .locator('[data-bind="dxControlsDescendantBindings: true"] div')
        .filter({
            hasText: '2 - Productos'
        })
        .nth(8)
        .click();

    await page
        .locator('#BtnActualizarClases span')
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
            .first(),
        'no se encuentra la clase'
    ).toBeAttached();

    await page.locator('#gridClases [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1).click();

    await page.locator('#txtClase_Descripcion .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtClase_Descripcion .dx-texteditor-input'), NUEVA_DESCRIPCION, {
        reemplazar: false
    });

    await page.locator('#txtClases_StrConcepto .dx-lookup-field').first().click();

    await escribir(page.locator('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input'), 'GENERAL', {
        reemplazar: false
    });

    await page
        .locator('[data-bind="dxControlsDescendantBindings: true"] div')
        .filter({
            hasText: '0 - GENERAL'
        })
        .nth(8)
        .click();

    await page
        .locator('#BtnActualizarClases span')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);
    await eliminarRegistroSiExiste(page, '#gridClases', CODIGO);
    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba Clases - Test Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiPosConfig.pagina);
    });

    test('Prueba Clases Happgi CRUD - Test Happgi', async ({ page }) => {
        await ejecutarPruebaClasesHappgi(page, testHappgiPosConfig, ingresarAplicacion);
    });
});

test.describe('Prueba Clases - MiHappgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiPosConfig.pagina);
    });

    test('Prueba Clases Happgi CRUD - MiHappgi', async ({ page }) => {
        await ejecutarPruebaClasesHappgi(page, miHappgiPosConfig, ingresarAplicacionMiHappgi);
    });
});
