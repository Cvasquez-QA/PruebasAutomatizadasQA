import {
    test,
    expect,
    ingresarAplicacion,
    abrirMaestros,
    eliminarRegistroSiExiste,
    cerrarSesion,
    cerrarPestana,
    eliminarRegistroDesdeGrid,
    ingresarAplicacionMiHappgi,
    escribir
} from '../../../../../../Funciones/HelpersHappgiPW.js';
import { miHappgiAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiLiteAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

const CODIGO = '1234567';
const DESCRIPCION = 'MIDESC123';
const PORCENTAJE = '87500';
const DESCRIPCION_EDIT = 'MINUEVADESC';
const PORCENTAJE_EDIT = '10278';

async function ejecutarPrueba(page, config, ingresar) {
    await ingresar(page, config);
    await abrirMaestros(page, 'TARIFAS AUT. RETENCIÓN');
    await eliminarRegistroSiExiste(page, '#gridTarifasCree', CODIGO);
    await page.locator('#gridTarifasCree .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#txtTarifaCree_Idfoco'), CODIGO, {
        reemplazar: false
    });

    await escribir(page.locator('#txtTarifaCree_Descripcion .dx-texteditor-input'), DESCRIPCION, {
        reemplazar: false
    });

    await escribir(page.locator('#txtTarifaCree_PorTar .dx-texteditor-input'), PORCENTAJE, {
        reemplazar: false
    });

    await page
        .locator('#BtnGuardarTarifaCree span')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(4000);

    await expect(
        page
            .locator('#gridTarifasCree td')
            .filter({
                hasText: CODIGO
            })
            .first()
    ).toBeAttached();

    await page.locator('#gridTarifasCree [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1).click();

    await page.locator('#txtTarifaCree_Descripcion .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtTarifaCree_Descripcion .dx-texteditor-input'), DESCRIPCION_EDIT, {
        reemplazar: false
    });

    await page.locator('#txtTarifaCree_PorTar .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtTarifaCree_PorTar .dx-texteditor-input'), PORCENTAJE_EDIT, {
        reemplazar: false
    });

    await page
        .locator('#BtnGuardarTarifaCree span')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);
    await eliminarRegistroDesdeGrid(page, '#gridTarifasCree');
    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba Tarifa AUT. RETENCION - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteAdminConfig.pagina);
    });

    test('Prueba Tarifa AUT. RETENCIÓN testhappgilite - Test HappgiLite', async ({ page }) => {
        await ejecutarPrueba(page, testHappgiLiteAdminConfig, ingresarAplicacion);
    });

    // fixture `Prueba Tarifa AUT. RETENCION - MiHappgi`
    //     .page(miHappgiAdminConfig.pagina);

    // test('Prueba Tarifa AUT. RETENCIÓN testhappgilite - MiHappgi', async t => {
    //     await ejecutarPrueba(t, miHappgiAdminConfig, ingresarAplicacionMiHappgi);
    // });
});
