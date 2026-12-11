import {
    test,
    expect,
    abrirMaestros,
    cerrarPestana,
    cerrarSesion,
    ingresarAplicacion,
    eliminarRegistroDesdeGrid,
    ingresarAplicacionMiHappgi,
    escribir,
    existe
} from '../../../../../../Funciones/HelpersHappgiPW.js';
import { testHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
const CODIGO = 'PruebaCodigoTipoTerc';

async function ejecutarPruebaTipotercerosTesthappgi(page, config, ingresar) {
    await ingresar(page, config);
    //Se ingresa al maestro
    await abrirMaestros(page, 'TIPOS TERCERO')
        //Se valida si está creado el registro y en caso de que si, lo elimina
        .typeText('#gridTiposTerceros .dx-texteditor-input', CODIGO)
        .wait(2000);
    if (
        await existe(
            page.locator('#gridTiposTerceros td').filter({
                hasText: CODIGO
            })
        )
    ) {
        await eliminarRegistroDesdeGrid(page, '#gridTiposTerceros');
    }
    await page.locator('#gridTiposTerceros .dx-button-content').nth(1).click();

    await escribir(page.locator('#txtIntIdTipoTercerofoco'), CODIGO, {
        reemplazar: false
    });

    await escribir(page.locator('#txtTipoTerceros_Descripcion .dx-texteditor-input'), 'descTipoTercero', {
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

    await escribir(page.locator('#txtTipoTerceros_Descripcion .dx-texteditor-input'), 'NuevaDescripciónTipoTerceros', {
        reemplazar: false
    });

    await page.locator('#txtTiposTerceros_IntPrecio .dx-lookup-field').first().click();

    await page
        .locator('.dx-item-content')
        .filter({
            hasText: 'Precio 1'
        })
        .first()
        .click();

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

test.describe('Prueba - Test Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiPosConfig.pagina);
    });

    test('Prueba CRUD TipoTerceros TestHappgi - Test Happgi', async ({ page }) => {
        await ejecutarPruebaTipotercerosTesthappgi(page, testHappgiPosConfig, ingresarAplicacion);
    });
});

test.describe('Prueba - MiHappgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiPosConfig.pagina);
    });

    test('Prueba CRUD TipoTerceros TestHappgi - MiHappgi', async ({ page }) => {
        await ejecutarPruebaTipotercerosTesthappgi(page, miHappgiPosConfig, ingresarAplicacionMiHappgi);
    });
});
