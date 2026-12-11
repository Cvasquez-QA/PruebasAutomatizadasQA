import {
    test,
    expect,
    abrirMaestros,
    cerrarPestana,
    cerrarSesion,
    eliminarRegistroSiExiste,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    escribir
} from '../../../../../../Funciones/HelpersHappgiPW.js';
import { testHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

const CODIGO = 'MiGrupo123';
const DESCRIPCION = 'MiDescripciónGrupo';
const NUEVA_DESCRIPCION = 'MiNuevaDescripciónGrupo';

async function ejecutarPruebaGruposHappgi(page, config, ingresar) {
    await ingresar(page, config);
    await abrirMaestros(page, 'GRUPOS');
    await eliminarRegistroSiExiste(page, '#gridGrupos', CODIGO);
    await page.locator('#gridGrupos .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#txtStrIdGrupo'), CODIGO, {
        reemplazar: false
    });

    await escribir(page.locator('#txtGrupo_Descripcion .dx-texteditor-input'), DESCRIPCION, {
        reemplazar: false
    });

    await page
        .locator('#BtnGuardarGrupos div')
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

    await page.locator('#gridGrupos [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1).click();

    await page.locator('#txtGrupo_Descripcion .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtGrupo_Descripcion .dx-texteditor-input'), NUEVA_DESCRIPCION, {
        reemplazar: false
    });

    await page
        .locator('#BtnGuardarGrupos div')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(3000);
    await eliminarRegistroSiExiste(page, '#gridGrupos', CODIGO);
    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba Grupos - Test Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiPosConfig.pagina);
    });

    test('Prueba Grupos Happgi CRUD - Test Happgi', async ({ page }) => {
        await ejecutarPruebaGruposHappgi(page, testHappgiPosConfig, ingresarAplicacion);
    });
});

test.describe('Prueba Grupos - MiHappgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiPosConfig.pagina);
    });

    test('Prueba Grupos Happgi CRUD - MiHappgi', async ({ page }) => {
        await ejecutarPruebaGruposHappgi(page, miHappgiPosConfig, ingresarAplicacionMiHappgi);
    });
});
