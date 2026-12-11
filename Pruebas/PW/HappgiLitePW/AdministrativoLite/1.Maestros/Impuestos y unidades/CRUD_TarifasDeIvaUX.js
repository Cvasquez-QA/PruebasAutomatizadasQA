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

const CODIGO = 'MiCodigoTarifaIva123';
const DESCRIPCION = 'MiDescTarifaIva123';
const PORCENTAJE = '40';
const PORCENTAJE2 = '1';
const DESCRIPCION_EDIT = 'minuevadescripcion';
const PORCENTAJE2_EDIT = '7.8';

async function ejecutarPrueba(page, config, ingresar) {
    await ingresar(page, config);
    await abrirMaestros(page, 'TARIFAS DE IVA');
    await eliminarRegistroSiExiste(page, '#gridTarifasIva', CODIGO);
    await page.locator('#gridTarifasIva .dx-button-content').nth(1).click();

    await escribir(page.locator('#txtIntIdIva'), CODIGO, {
        reemplazar: false
    });

    await escribir(page.locator('#txtTarifaIva_Descripcion .dx-texteditor-input'), DESCRIPCION, {
        reemplazar: false
    });

    await escribir(page.locator('#txtTarifaIva_Porcentaje .dx-texteditor-input'), PORCENTAJE, {
        reemplazar: false
    });

    await escribir(page.locator('#txtTarifaIva_Porcentaje2 .dx-texteditor-input'), PORCENTAJE2, {
        reemplazar: false
    });

    await page
        .locator('#BtnGuardarTarifaIva div')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(4000);

    await expect(
        page
            .locator('#gridTarifasIva td')
            .filter({
                hasText: CODIGO
            })
            .first()
    ).toBeAttached();

    await page.locator('#gridTarifasIva [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1).click();

    await page.locator('#txtTarifaIva_Descripcion .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtTarifaIva_Descripcion .dx-texteditor-input'), DESCRIPCION_EDIT, {
        reemplazar: false
    });

    await page.locator('#txtTarifaIva_Porcentaje2 .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtTarifaIva_Porcentaje2 .dx-texteditor-input'), PORCENTAJE2_EDIT, {
        reemplazar: false
    });

    await page.locator('#BtnGuardarTarifaIva .dx-icon.dx-icon-save').first().click();
    await page.waitForTimeout(4000);
    await eliminarRegistroDesdeGrid(page, '#gridTarifasIva');
    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba Tarifas de IVA - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteAdminConfig.pagina);
    });

    test('Prueba Tarifas de IVA CRUD testhappgilite - Test HappgiLite', async ({ page }) => {
        await ejecutarPrueba(page, testHappgiLiteAdminConfig, ingresarAplicacion);
    });

    // fixture `Prueba Tarifas de IVA - MiHappgi`
    //     .page(miHappgiAdminConfig.pagina);

    // test('Prueba Tarifas de IVA CRUD testhappgilite - MiHappgi', async t => {
    //     await ejecutarPrueba(t, miHappgiAdminConfig, ingresarAplicacionMiHappgi);
    // });
});
