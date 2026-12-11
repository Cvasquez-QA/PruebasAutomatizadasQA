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
const CODIGO = 'mitransaccion123';

async function ejecutarPruebaTransaccionTesthappgi(page, config, ingresar) {
    await ingresar(page, config);
    await abrirMaestros(page, 'TRANSACCIONES');
    await eliminarRegistroSiExiste(page, '#gridTransacciones', CODIGO);
    await page.locator('#gridTransacciones .dx-icon.dx-icon-add').first().click();
    await page.waitForTimeout(1500);

    await escribir(page.locator('#txtIntIdTransaccion'), CODIGO, {
        reemplazar: false
    });

    await escribir(page.locator('#TxtTransaccion_Descripcion .dx-texteditor-input'), 'midesctransaccion', {
        reemplazar: false
    });

    await page
        .locator('#BtnGuardarTransaccion span')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);

    await expect(
        page
            .locator('#gridTransacciones td')
            .filter({
                hasText: CODIGO
            })
            .first()
    ).toBeAttached();

    await page
        .locator('#gridTransacciones [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]')
        .nth(1)
        .click();

    await page.waitForTimeout(1500);
    await page.locator('#TxtTransaccion_Descripcion .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#TxtTransaccion_Descripcion .dx-texteditor-input'), 'minuevadesc', {
        reemplazar: false
    });

    await page
        .locator('#BtnGuardarTransaccion span')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);

    await expect(
        page
            .locator('#gridTransacciones td')
            .filter({
                hasText: CODIGO
            })
            .first()
    ).toBeAttached();

    await eliminarRegistroDesdeGrid(page, '#gridTransacciones');
    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba - Test Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiPosConfig.pagina);
    });

    test('Prueba Transaccion testhappgi - Test Happgi', async ({ page }) => {
        await ejecutarPruebaTransaccionTesthappgi(page, testHappgiPosConfig, ingresarAplicacion);
    });
});

test.describe('Prueba - MiHappgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiPosConfig.pagina);
    });

    test('Prueba Transaccion testhappgi - MiHappgi', async ({ page }) => {
        await ejecutarPruebaTransaccionTesthappgi(page, miHappgiPosConfig, ingresarAplicacionMiHappgi);
    });
});
