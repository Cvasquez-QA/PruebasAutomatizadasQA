import {
    test,
    expect,
    filtrarPor,
    seleccionarOpcion,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    abrirMaestros,
    eliminarRegistroSiExiste,
    cerrarSesion,
    cerrarPestana,
    eliminarRegistroDesdeGrid,
    escribir
} from '../../../../../../Funciones/HelpersHappgiPW.js';
import { miHappgiAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiLiteAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

const CODIGO = 'MiTipo123';
const DESCRIPCION = 'MiDescripcionTipo';
const DESCRIPCION_EDIT = 'minuevadescripcion';
const CONCEPTO_FILTRO = 'GENERAL';
const CONCEPTO = '0 - GENERAL';

async function ejecutarPrueba(page, config, ingresar) {
    await ingresar(page, config);
    await abrirMaestros(page, 'TIPOS');
    await eliminarRegistroSiExiste(page, '#gridTipos', CODIGO);
    await page.locator('#gridTipos .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#txtStrIdTipo'), CODIGO, {
        reemplazar: false
    });

    await escribir(page.locator('#txtTipo_Descripcion .dx-texteditor-input'), DESCRIPCION, {
        reemplazar: false
    });

    await page
        .locator('#BtnGuardarTipo span')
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
            .first()
    ).toBeAttached();

    await page.waitForTimeout(1000);
    await page.locator('#gridTipos [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1).click();
    await page.locator('#txtTipo_Descripcion .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtTipo_Descripcion .dx-texteditor-input'), DESCRIPCION_EDIT, {
        reemplazar: false
    });

    await page.locator('#txtMaestroTipo_Concepto .dx-lookup-field').first().click();

    await filtrarPor(page, CONCEPTO_FILTRO);
    await page.waitForTimeout(2000);
    await seleccionarOpcion(page, CONCEPTO);

    await page
        .locator('#BtnGuardarTipo div')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);
    await eliminarRegistroDesdeGrid(page, '#gridTipos');
    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba Tipos - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteAdminConfig.pagina);
    });

    test('Prueba CRUD Tipos testHappgi - Test HappgiLite', async ({ page }) => {
        await ejecutarPrueba(page, testHappgiLiteAdminConfig, ingresarAplicacion);
    });

    // fixture `Prueba Tipos - MiHappgi`
    //     .page(miHappgiAdminConfig.pagina);

    // test('Prueba CRUD Tipos testHappgi - MiHappgi', async t => {
    //     await ejecutarPrueba(t, miHappgiAdminConfig, ingresarAplicacionMiHappgi);
    // });
});
