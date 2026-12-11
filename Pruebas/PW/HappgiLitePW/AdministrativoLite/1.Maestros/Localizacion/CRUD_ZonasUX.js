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

const CODIGO = 'MiZona123';
const DESCRIPCION = 'DescripcionMiZona';
const DESCRIPCION_EDIT = 'NuevaDescripcionZona';

async function ejecutarPrueba(page, config, ingresar) {
    await ingresar(page, config);
    await abrirMaestros(page, 'ZONAS');
    await eliminarRegistroSiExiste(page, '#gridZonas', CODIGO);
    await page.locator('#gridZonas .dx-button-content').nth(1).click();

    await escribir(page.locator('#txtZona_Codigofocus'), CODIGO, {
        reemplazar: false
    });

    await escribir(page.locator('#txtZona_Descripcion .dx-texteditor-input'), DESCRIPCION, {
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

    await escribir(page.locator('#txtZona_Descripcion .dx-texteditor-input'), DESCRIPCION_EDIT, {
        reemplazar: false
    });

    await page.locator('#BtnActualizarZona .dx-icon.dx-icon-save').first().click();
    await page.waitForTimeout(3000);
    await eliminarRegistroDesdeGrid(page, '#gridZonas');
    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba Zonas - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteAdminConfig.pagina);
    });

    test('Prueba Zonas testhappgilite CRUD - Test HappgiLite', async ({ page }) => {
        await ejecutarPrueba(page, testHappgiLiteAdminConfig, ingresarAplicacion);
    });

    // fixture `Prueba Zonas - MiHappgi`
    //     .page(miHappgiAdminConfig.pagina);

    // test('Prueba Zonas testhappgilite CRUD - MiHappgi', async t => {
    //     await ejecutarPrueba(t, miHappgiAdminConfig, ingresarAplicacionMiHappgi);
    // });
});
