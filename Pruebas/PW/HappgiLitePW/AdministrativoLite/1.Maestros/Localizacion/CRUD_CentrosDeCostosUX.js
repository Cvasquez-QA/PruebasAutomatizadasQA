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

const CODIGO = 'MiCentroCosto';
const DESCRIPCION = 'MIDESCRIPCION';
const DESCRIPCION_EDIT = 'MINUEVADESCRIPCION';

async function ejecutarPrueba(page, config, ingresar) {
    await ingresar(page, config);
    await abrirMaestros(page, 'CENTRO DE COSTO');
    await eliminarRegistroSiExiste(page, '#gridCentrosCostos', CODIGO);
    await page.locator('#gridCentrosCostos .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#txtCentroCosto_Codigofocus'), CODIGO, {
        reemplazar: false
    });

    await escribir(page.locator('#txtCentroCosto_Descripcion .dx-texteditor-input'), DESCRIPCION, {
        reemplazar: false
    });

    await page.locator('#txtCentroCosto_Estado .dx-checkbox-icon').first().click();

    await page
        .locator('#BtnActualizarCentroCosto span')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(3000);

    await expect(
        page
            .locator('#gridCentrosCostos td')
            .filter({
                hasText: CODIGO
            })
            .first()
    ).toBeAttached();

    await page
        .locator('#gridCentrosCostos [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]')
        .nth(1)
        .click();

    await page.locator('#txtCentroCosto_Descripcion .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtCentroCosto_Descripcion .dx-texteditor-input'), DESCRIPCION_EDIT, {
        reemplazar: false
    });

    await page
        .locator('#BtnActualizarCentroCosto div')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(4000);
    await eliminarRegistroDesdeGrid(page, '#gridCentrosCostos');
    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba CENTROS DE COSTO - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteAdminConfig.pagina);
    });

    test('Prueba CENTROS DE COSTO testhappgilite CRUD - Test HappgiLite', async ({ page }) => {
        await ejecutarPrueba(page, testHappgiLiteAdminConfig, ingresarAplicacion);
    });

    // fixture `Prueba CENTROS DE COSTO - MiHappgi`
    //     .page(miHappgiAdminConfig.pagina);

    // test('Prueba CENTROS DE COSTO testhappgilite CRUD - MiHappgi', async t => {
    //     await ejecutarPrueba(t, miHappgiAdminConfig, ingresarAplicacionMiHappgi);
    // });
});
