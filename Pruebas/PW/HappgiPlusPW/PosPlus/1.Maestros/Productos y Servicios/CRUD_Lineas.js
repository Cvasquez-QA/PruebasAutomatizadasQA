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
const CODIGO = '123456';

async function ejecutarPruebaLNeasTesthappgi(page, config, ingresar) {
    await ingresar(page, config);
    await abrirMaestros(page, 'LINEAS');
    //Se valida si está creado el registro y en caso de que si, lo elimina
    await eliminarRegistroSiExiste(page, '#gridLineas', CODIGO);
    await page.locator('#gridLineas .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#txtStrIdLinea'), CODIGO, {
        reemplazar: false
    });

    await escribir(page.locator('#txtLineas_Descripcion .dx-texteditor-input'), 'MiDescripciónLinea', {
        reemplazar: false
    });

    await page
        .locator('#BtnGuardarLinea div')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(3000);

    await expect(
        page
            .locator('td')
            .filter({
                hasText: CODIGO
            })
            .first()
    ).toBeAttached();

    await page.locator('#gridLineas [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1).click();

    await page.locator('#txtLineas_Descripcion .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtLineas_Descripcion .dx-texteditor-input'), 'MiNuevaDescripciónLinea', {
        reemplazar: false
    });

    await page
        .locator('#BtnGuardarLinea div')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(3000);
    await eliminarRegistroDesdeGrid(page, '#gridLineas');
    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba - Test Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiPosConfig.pagina);
    });

    test('Prueba Líneas testhappgi - Test Happgi', async ({ page }) => {
        await ejecutarPruebaLNeasTesthappgi(page, testHappgiPosConfig, ingresarAplicacion);
    });
});

test.describe('Prueba - MiHappgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiPosConfig.pagina);
    });

    test('Prueba Líneas testhappgi - MiHappgi', async ({ page }) => {
        await ejecutarPruebaLNeasTesthappgi(page, miHappgiPosConfig, ingresarAplicacionMiHappgi);
    });
});
