import { miHappgiNominaConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiLiteNominaConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import {
    test,
    expect,
    abrirHerramientas,
    cerrarPestana,
    cerrarSesion,
    eliminarRegistroDesdeGrid,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    escribir
} from '../../../../../../Funciones/HelpersHappgiPW.js';

const PERFIL_CODIGO = '0001';
const PERFIL_DESCRIPCION = 'MiDescPerfilQA';
const PERFIL_DESCRIPCION_ACTUALIZADA = 'MiNuevaDescPerfilQA2';

async function ejecutarPrueba(page, config, ingresar) {
    await ingresar(page, config);
    await abrirHerramientas(page, 'PERFILES');
    await page.waitForTimeout(2000);
    await page.locator('#gridPerfiles .dx-icon.dx-icon-add').first().click();
    await page.waitForTimeout(2000);

    await escribir(page.locator('#txtIdPerfilesfocus'), PERFIL_CODIGO, {
        reemplazar: false
    });

    await escribir(page.locator('#txtDescripcion .dx-texteditor-input'), PERFIL_DESCRIPCION, {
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
    await page.waitForTimeout(10000);

    await escribir(page.locator('#gridPerfiles .dx-texteditor-input'), PERFIL_CODIGO, {
        reemplazar: false
    });

    await page.waitForTimeout(3000);

    await expect(
        page
            .locator('#gridPerfiles td')
            .filter({
                hasText: PERFIL_CODIGO
            })
            .first()
    ).toBeAttached();

    await page.waitForTimeout(2000);

    await page.locator('#gridPerfiles [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').first().click();

    await page.waitForTimeout(2000);
    await page.locator('#txtDescripcion .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtDescripcion .dx-texteditor-input'), PERFIL_DESCRIPCION_ACTUALIZADA, {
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
    /*
//Se elimina
    await abrirHerramientas(t, 'PERFILES');
    await t
    .wait(2000)
    .typeText('#gridPerfiles .dx-texteditor-input', '0001')
    .wait(3000);
await eliminarRegistroDesdeGrid(t, '#gridPerfiles');
    */
    await cerrarSesion(page);
}

test.describe('Prueba Perfiles Happgi Nómina - Mi Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiNominaConfig.pagina);
    });

    test('Mi Happgi - Prueba Perfil CRUD', async ({ page }) => {
        await ejecutarPrueba(page, miHappgiNominaConfig, ingresarAplicacionMiHappgi);
    });
});

test.describe('Prueba Perfiles Happgi Nómina - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteNominaConfig.pagina);
    });

    test('Test HappgiLite - Prueba Perfil CRUD', async ({ page }) => {
        await ejecutarPrueba(page, testHappgiLiteNominaConfig, ingresarAplicacion);
    });
});
