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

const CODIGO = '123456';
const DESCRIPCION = 'MiDescripciónLinea';
const DESCRIPCION_EDIT = 'MiNuevaDescripciónLinea';

async function ejecutarPrueba(page, config, ingresar) {
    await ingresar(page, config);
    await abrirMaestros(page, 'LINEAS');
    await eliminarRegistroSiExiste(page, '#gridLineas', CODIGO);
    await page.locator('#gridLineas .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#txtStrIdLinea'), CODIGO, {
        reemplazar: false
    });

    await escribir(page.locator('#txtLineas_Descripcion .dx-texteditor-input'), DESCRIPCION, {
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

    await escribir(page.locator('#txtLineas_Descripcion .dx-texteditor-input'), DESCRIPCION_EDIT, {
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

test.describe('Prueba Lineas - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteAdminConfig.pagina);
    });

    test('Prueba Líneas testhappgilite - Test HappgiLite', async ({ page }) => {
        await ejecutarPrueba(page, testHappgiLiteAdminConfig, ingresarAplicacion);
    });

    // fixture `Prueba Lineas - MiHappgi`
    //     .page(miHappgiAdminConfig.pagina);

    // test('Prueba Líneas testhappgilite - MiHappgi', async t => {
    //     await ejecutarPrueba(t, miHappgiAdminConfig, ingresarAplicacionMiHappgi);
    // });
});
