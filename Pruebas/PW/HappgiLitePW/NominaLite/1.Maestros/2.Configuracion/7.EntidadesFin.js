import { miHappgiNominaConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiLiteNominaConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
//En mi happgi no se han publicado unos cambios, por lo que la pruebas fallan
import {
    test,
    expect,
    abrirMaestros,
    cerrarSesion,
    eliminarRegistroDesdeGrid,
    eliminarRegistroSiExiste,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    escribir,
    salirIframe
} from '../../../../../../Funciones/HelpersHappgiPW.js';

const CODIGO_ENTIDAD = 'mientidad123';
const DESCRIPCION_ENTIDAD = 'midescentidadfin';
const DESCRIPCION_EDITADA = 'minuevadesc';
const CODIGO_ACH = 'miacn()';
const CODIGO_ACH_ALTERNO = 'miach#';

async function ejecutarPrueba(page, config, ingresar) {
    await ingresar(page, config);
    await abrirMaestros(page, 'ENTIDADESFIN');
    await eliminarRegistroSiExiste(page, '#gridEntidadesFinancieras', CODIGO_ENTIDAD);

    await page.locator('#gridEntidadesFinancieras .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#txtIdEntidadfoco'), CODIGO_ENTIDAD, {
        reemplazar: false
    });

    await escribir(page.locator('#txtEntidadFinanciera_Descripcion .dx-texteditor-input'), DESCRIPCION_ENTIDAD, {
        reemplazar: false
    });

    await escribir(page.locator('#txtEntidadFinanciera_CodigoAch .dx-texteditor-input'), CODIGO_ACH, {
        reemplazar: false
    });

    await escribir(page.locator('#txtEntidadFinanciera_CodigoAch1 .dx-texteditor-input'), CODIGO_ACH_ALTERNO, {
        reemplazar: false
    });

    await page
        .locator('#BtnActualizarEntidadFinanciera span')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);

    await expect(
        page
            .locator('#gridEntidadesFinancieras td')
            .filter({
                hasText: CODIGO_ENTIDAD
            })
            .first()
    ).toBeAttached();

    await page
        .locator('#gridEntidadesFinancieras [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]')
        .nth(1)
        .click();

    await page.locator('#txtEntidadFinanciera_Descripcion .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtEntidadFinanciera_Descripcion .dx-texteditor-input'), DESCRIPCION_EDITADA, {
        reemplazar: false
    });

    await page
        .locator('#BtnActualizarEntidadFinanciera span')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);
    await eliminarRegistroDesdeGrid(page, '#gridEntidadesFinancieras');
    await salirIframe(page);
    await cerrarSesion(page);
}

test.describe('Prueba Entidad Financiera Happgi Nomina - Mi Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiNominaConfig.pagina);
    });

    test('Prueba Entidad Financiera - Mi Happgi', async ({ page }) => {
        await ejecutarPrueba(page, miHappgiNominaConfig, ingresarAplicacionMiHappgi);
    });
});

test.describe('Prueba Entidad Financiera Happgi Nomina - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteNominaConfig.pagina);
    });

    test('Prueba Entidad Financiera - Test HappgiLite', async ({ page }) => {
        await ejecutarPrueba(page, testHappgiLiteNominaConfig, ingresarAplicacion);
    });
});
