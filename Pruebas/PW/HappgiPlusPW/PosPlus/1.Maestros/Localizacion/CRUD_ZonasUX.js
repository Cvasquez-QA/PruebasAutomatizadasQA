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
const CODIGO = 'MiZona123';

async function ejecutarPruebaZonasTesterp(page, config, ingresar) {
    await ingresar(page, config);
    await abrirMaestros(page, 'ZONAS');
    await eliminarRegistroSiExiste(page, '#gridZonas', CODIGO);
    await page.locator('#gridZonas .dx-button-content').nth(1).click();

    await escribir(page.locator('#txtZona_Codigofocus'), CODIGO, {
        reemplazar: false
    });

    await escribir(page.locator('#txtZona_Descripcion .dx-texteditor-input'), 'DescripcionMiZona', {
        reemplazar: false
    });

    await page
        .locator('#BtnActualizarZona div')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(4000);

    await expect(
        page
            .locator('#gridZonas td')
            .filter({
                hasText: CODIGO
            })
            .first()
    ).toBeAttached();

    await page.locator('#gridZonas [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1).click();
    await page.locator('#txtZona_Descripcion .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtZona_Descripcion .dx-texteditor-input'), 'NuevaDescripcionZona', {
        reemplazar: false
    });

    await page.locator('#BtnActualizarZona .dx-icon.dx-icon-save').first().click();
    await page.waitForTimeout(3000);
    await eliminarRegistroDesdeGrid(page, '#gridZonas');
    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba - Test Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiPosConfig.pagina);
    });

    test('Prueba Zonas testErp CRUD - Test Happgi', async ({ page }) => {
        await ejecutarPruebaZonasTesterp(page, testHappgiPosConfig, ingresarAplicacion);
    });
});

test.describe('Prueba - MiHappgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiPosConfig.pagina);
    });

    test('Prueba Zonas testErp CRUD - MiHappgi', async ({ page }) => {
        await ejecutarPruebaZonasTesterp(page, miHappgiPosConfig, ingresarAplicacionMiHappgi);
    });
});
