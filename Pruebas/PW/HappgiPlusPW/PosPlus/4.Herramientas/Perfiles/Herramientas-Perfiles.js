import {
    test,
    expect,
    abrirHerramientas,
    cerrarSesion,
    ingresarAplicacion,
    cerrarPestana,
    ingresarAplicacionMiHappgi,
    escribir
} from '../../../../../../Funciones/HelpersHappgiPW.js';
import { testHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

const CODIGO_PERFIL = '0001';
const DESCRIPCION = 'MiDescPerfilQA';
const DESCRIPCION_EDIT = 'MiNuevaDescPerfilQA2';

async function ejecutarPruebaHerramientasPerfiles(page, config, ingresar) {
    await ingresar(page, config);
    await abrirHerramientas(page, 'PERFILES');
    await page.waitForTimeout(2000);
    await page.locator('#gridPerfiles .dx-icon.dx-icon-add').first().click();
    await page.waitForTimeout(2000);

    await escribir(page.locator('#txtIdPerfilesfocus'), CODIGO_PERFIL, {
        reemplazar: false
    });

    await escribir(page.locator('#txtDescripcion .dx-texteditor-input'), DESCRIPCION, {
        reemplazar: false
    });

    await page
        .locator('#BtnGuardarPerfiles span')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await cerrarPestana(page);
    await abrirHerramientas(page, 'PERFILES');

    await escribir(page.locator('#gridPerfiles .dx-texteditor-input'), CODIGO_PERFIL, {
        reemplazar: false
    });

    await page.waitForTimeout(3000);

    await expect(
        page
            .locator('#gridPerfiles td')
            .filter({
                hasText: CODIGO_PERFIL
            })
            .first()
    ).toBeAttached();

    await page.waitForTimeout(2000);

    await page.locator('#gridPerfiles [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').first().click();

    await page.waitForTimeout(2000);
    await page.locator('#txtDescripcion .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtDescripcion .dx-texteditor-input'), DESCRIPCION_EDIT, {
        reemplazar: false
    });

    await page
        .locator('#BtnGuardarPerfiles span')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba Herramientas Perfiles - Test Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiPosConfig.pagina);
    });

    test('Prueba Herramientas - CRUD Perfiles - Test Happgi', async ({ page }) => {
        await ejecutarPruebaHerramientasPerfiles(page, testHappgiPosConfig, ingresarAplicacion);
    });
});

test.describe('Prueba Herramientas Perfiles - MiHappgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiPosConfig.pagina);
    });

    test('Prueba Herramientas - CRUD Perfiles - MiHappgi', async ({ page }) => {
        await ejecutarPruebaHerramientasPerfiles(page, miHappgiPosConfig, ingresarAplicacionMiHappgi);
    });
});
