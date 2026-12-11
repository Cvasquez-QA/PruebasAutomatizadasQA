import {
    test,
    expect,
    ingresarAplicacion,
    abrirMaestros,
    seleccionarOpcion,
    eliminarRegistroSiExiste,
    cerrarSesion,
    cerrarPestana,
    eliminarRegistroDesdeGrid,
    ingresarAplicacionMiHappgi,
    escribir
} from '../../../../../../Funciones/HelpersHappgiPW.js';
import { miHappgiAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiLiteAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

const CODIGO = 'codUni';
const DESCRIPCION = 'midescunidad';
const OPCION_CODIGO_DIAN = '91 - alimenta';
const DESCRIPCION_EDIT = 'minuevadescunidad';
const OPCION_CODIGO_DIAN_EDIT = 'A1 - 15 calorías C';

async function ejecutarPrueba(page, config, ingresar) {
    await ingresar(page, config);
    await abrirMaestros(page, 'UNIDADES');
    await eliminarRegistroSiExiste(page, '#gridUnidades', CODIGO);
    await page.locator('#gridUnidades .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#txtStrIdUnidad'), CODIGO, {
        reemplazar: false
    });

    await escribir(page.locator('#txtUnidad_Descripcion .dx-texteditor-input'), DESCRIPCION, {
        reemplazar: false
    });

    await page.locator('#txtUnidad_Codigo_DIAN .dx-lookup-field').first().click();
    await seleccionarOpcion(page, OPCION_CODIGO_DIAN);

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

    await escribir(page.locator('#txtUnidad_Descripcion .dx-texteditor-input'), DESCRIPCION_EDIT, {
        reemplazar: false
    });

    await page.locator('#txtUnidad_Codigo_DIAN .dx-lookup-field').first().click();
    await seleccionarOpcion(page, OPCION_CODIGO_DIAN_EDIT);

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

test.describe('Prueba Unidades - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteAdminConfig.pagina);
    });

    test('Prueba Unidades CRUD testHappgi - Test HappgiLite', async ({ page }) => {
        await ejecutarPrueba(page, testHappgiLiteAdminConfig, ingresarAplicacion);
    });

    // fixture `Prueba Unidades - MiHappgi`
    //     .page(miHappgiAdminConfig.pagina);

    // test('Prueba Unidades CRUD testHappgi - MiHappgi', async t => {
    //     await ejecutarPrueba(t, miHappgiAdminConfig, ingresarAplicacionMiHappgi);
    // });
});
