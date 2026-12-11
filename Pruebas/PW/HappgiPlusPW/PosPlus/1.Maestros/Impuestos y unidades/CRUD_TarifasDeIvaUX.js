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
const CODIGO = 'MiCodigoTarifaIva123';

async function ejecutarPruebaTarifasDeIvaTesthappgi(page, config, ingresar) {
    await ingresar(page, config);
    await abrirMaestros(page, 'TARIFAS IVA');
    await eliminarRegistroSiExiste(page, '#gridTarifasIva', CODIGO);
    await page.locator('#gridTarifasIva .dx-button-content').nth(1).click();

    await escribir(page.locator('#txtIntIdIva'), CODIGO, {
        reemplazar: false
    });

    await escribir(page.locator('#txtTarifaIva_Descripcion .dx-texteditor-input'), 'MiDescTarifaIva123', {
        reemplazar: false
    });

    await escribir(page.locator('#txtTarifaIva_Porcentaje .dx-texteditor-input'), '40', {
        reemplazar: false
    });

    await escribir(page.locator('#txtTarifaIva_Porcentaje2 .dx-texteditor-input'), '1', {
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

    await escribir(page.locator('#txtTarifaIva_Descripcion .dx-texteditor-input'), 'minuevadescripcion', {
        reemplazar: false
    });

    await page.locator('#txtTarifaIva_Porcentaje2 .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtTarifaIva_Porcentaje2 .dx-texteditor-input'), '7.8', {
        reemplazar: false
    });

    await page.locator('#BtnGuardarTarifaIva .dx-icon.dx-icon-save').first().click();
    await page.waitForTimeout(4000);
    await eliminarRegistroDesdeGrid(page, '#gridTarifasIva');
    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba - Test Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiPosConfig.pagina);
    });

    test('Prueba Tarifas de IVA CRUD testhappgi - Test Happgi', async ({ page }) => {
        await ejecutarPruebaTarifasDeIvaTesthappgi(page, testHappgiPosConfig, ingresarAplicacion);
    });
});

test.describe('Prueba - MiHappgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiPosConfig.pagina);
    });

    test('Prueba Tarifas de IVA CRUD testhappgi - MiHappgi', async ({ page }) => {
        await ejecutarPruebaTarifasDeIvaTesthappgi(page, miHappgiPosConfig, ingresarAplicacionMiHappgi);
    });
});
