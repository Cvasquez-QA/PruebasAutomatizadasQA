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
const CODIGO = 'pruebaCodigoActividadEco';

async function ejecutarPruebaActividadesecoTesthappgi(page, config, ingresar) {
    await ingresar(page, config);
    //Se ingresa al maestro
    await abrirMaestros(page, 'ACTIVIDADES ECO')
        //Se valida si está creado el registro y en caso de que si, lo elimina
        .typeText('#gridActividadesEconomicas .dx-texteditor-input', CODIGO)
        .wait(2000);
    if (
        await existe(
            page.locator('#gridActividadesEconomicas td').filter({
                hasText: CODIGO
            })
        )
    ) {
        await eliminarRegistroDesdeGrid(page, '#gridActividadesEconomicas');
    }
    await page.locator('#gridActividadesEconomicas .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#txtStrIdActividadEco'), CODIGO, {
        reemplazar: false
    });

    await escribir(page.locator('#txtActividadEconomica_Descripcion'), 'descActividadEco', {
        reemplazar: false
    });

    await page
        .locator('#BtnGuardarActividadEconomica span')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(3000);

    await expect(
        page
            .locator('#gridActividadesEconomicas td')
            .filter({
                hasText: CODIGO
            })
            .first()
    ).toBeAttached();

    await page
        .locator('#gridActividadesEconomicas [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]')
        .nth(1)
        .click();

    await page.locator('#txtActividadEconomica_Descripcion').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtActividadEconomica_Descripcion .dx-texteditor-input'), 'nuevaDescActividadEco', {
        reemplazar: false
    });

    await page
        .locator('#BtnGuardarActividadEconomica span')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(4000);
    await eliminarRegistroDesdeGrid(page, '#gridActividadesEconomicas');
    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba - Test Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiPosConfig.pagina);
    });

    test('Prueba CRUD ActividadesEco TestHappgi - Test Happgi', async ({ page }) => {
        await ejecutarPruebaActividadesecoTesthappgi(page, testHappgiPosConfig, ingresarAplicacion);
    });
});

test.describe('Prueba - MiHappgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiPosConfig.pagina);
    });

    test('Prueba CRUD ActividadesEco TestHappgi - MiHappgi', async ({ page }) => {
        await ejecutarPruebaActividadesecoTesthappgi(page, miHappgiPosConfig, ingresarAplicacionMiHappgi);
    });
});
