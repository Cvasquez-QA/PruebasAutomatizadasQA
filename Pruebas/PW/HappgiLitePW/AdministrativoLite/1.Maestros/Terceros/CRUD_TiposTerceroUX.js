import {
    test,
    expect,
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

const CODIGO = 'PruebaCodigoTipoTerc';
const DESCRIPCION = 'descTipoTercero';
const DESCRIPCION_EDIT = 'NuevaDescripciónTipoTerceros';
const PRECIO_1 = '1 - Precio 1';

async function ejecutarPrueba(page, config, ingresar) {
    await ingresar(page, config);
    await abrirMaestros(page, 'TIPOS TERCERO');
    await eliminarRegistroSiExiste(page, '#gridTiposTerceros', CODIGO);
    await page.locator('#gridTiposTerceros .dx-button-content').nth(1).click();

    await escribir(page.locator('#txtIntIdTipoTercerofoco'), CODIGO, {
        reemplazar: false
    });

    await escribir(page.locator('#txtTipoTerceros_Descripcion .dx-texteditor-input'), DESCRIPCION, {
        reemplazar: false
    });

    await page
        .locator('#BtnGuardarTipoTerceros div')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);

    await expect(
        page
            .locator('#gridTiposTerceros td')
            .filter({
                hasText: CODIGO
            })
            .first()
    ).toBeAttached();

    await page
        .locator('#gridTiposTerceros [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]')
        .nth(1)
        .click();

    await page.locator('#txtTipoTerceros_Descripcion .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtTipoTerceros_Descripcion .dx-texteditor-input'), DESCRIPCION_EDIT, {
        reemplazar: false
    });

    await page.locator('#txtTiposTerceros_IntPrecio .dx-lookup-field').first().click();
    await seleccionarOpcion(page, PRECIO_1);

    await page
        .locator('#BtnGuardarTipoTerceros span')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);
    await eliminarRegistroDesdeGrid(page, '#gridTiposTerceros');
    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba Tipo Terceros - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteAdminConfig.pagina);
    });

    test('Prueba Tipo Tercero testHappgi - Test HappgiLite', async ({ page }) => {
        await ejecutarPrueba(page, testHappgiLiteAdminConfig, ingresarAplicacion);
    });

    // fixture `Prueba Tipo Terceros - MiHappgi`
    //     .page(miHappgiAdminConfig.pagina);

    // test('Prueba Tipo Tercero testHappgi - MiHappgi', async t => {
    //     await ejecutarPrueba(t, miHappgiAdminConfig, ingresarAplicacionMiHappgi);
    // });
});
