import {
    test,
    expect,
    abrirMaestros,
    cerrarPestana,
    cerrarSesion,
    eliminarRegistroSiExiste,
    ingresarAplicacion,
    eliminarRegistroDesdeGrid,
    ingresarAplicacionMiHappgi,
    escribir
} from '../../../../../../Funciones/HelpersHappgiPW.js';
import { testHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
const CODIGO = 'codReteFte';

async function ejecutarPruebaRteFnteTesthappgi(page, config, ingresar) {
    await ingresar(page, config);
    await abrirMaestros(page, 'TABLAS RETE FTE');
    await eliminarRegistroSiExiste(page, '#gridTarifasRetenciones', CODIGO);
    await page.locator('#gridTarifasRetenciones .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#txtIntIdRetencion'), CODIGO, {
        reemplazar: false
    });

    await page.locator('#txtTarifasRetencion_Descripcion .dx-texteditor-input').first().click();

    await escribir(page.locator('#txtTarifasRetencion_Descripcion .dx-texteditor-input'), 'DESCRIPCIONRETEFUENTE', {
        reemplazar: false
    });

    await escribir(page.locator('#txtTarifasRetencion_BaseRteFte .dx-texteditor-input'), '5314', {
        reemplazar: false
    });

    await escribir(page.locator('#txtTarifasRetencion_PorcentajeND .dx-texteditor-input'), '801', {
        reemplazar: false
    });

    await escribir(page.locator('#txtTarifasRetencion_PorcentajeDecl .dx-texteditor-input'), '100', {
        reemplazar: false
    });

    await escribir(page.locator('#txtTarifasRetencion_BaseRteIca .dx-texteditor-input'), '896', {
        reemplazar: false
    });

    await escribir(page.locator('#txtTarifasRetencion_Porcentaje .dx-texteditor-input'), '5664', {
        reemplazar: false
    });

    await page
        .locator('#BtnGuardarTarifasRetencion span')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(4000);

    await expect(
        page
            .locator('#gridTarifasRetenciones td')
            .filter({
                hasText: CODIGO
            })
            .first()
    ).toBeAttached();

    await page.waitForTimeout(2000);

    await page
        .locator('#gridTarifasRetenciones [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]')
        .nth(1)
        .click();

    await page.locator('#txtTarifasRetencion_Descripcion .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(
        page.locator('#txtTarifasRetencion_Descripcion .dx-texteditor-input'),
        'NuevaDescripciónReteFuente',
        {
            reemplazar: false
        }
    );

    await page.locator('#txtTarifasRetencion_BaseRteFte .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtTarifasRetencion_BaseRteFte .dx-texteditor-input'), '5000', {
        reemplazar: false
    });

    await page.locator('#txtTarifasRetencion_BaseRteIca .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtTarifasRetencion_BaseRteIca .dx-texteditor-input'), '800069', {
        reemplazar: false
    });

    await page.locator('#txtTarifasRetencion_Porcentaje .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtTarifasRetencion_Porcentaje .dx-texteditor-input'), '8411', {
        reemplazar: false
    });

    await page
        .locator('#BtnGuardarTarifasRetencion div')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);
    await eliminarRegistroDesdeGrid(page, '#gridTarifasRetenciones');
    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba - Test Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiPosConfig.pagina);
    });

    test('Prueba Rte Fnte CRUD testHappgi - Test Happgi', async ({ page }) => {
        await ejecutarPruebaRteFnteTesthappgi(page, testHappgiPosConfig, ingresarAplicacion);
    });
});

test.describe('Prueba - MiHappgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiPosConfig.pagina);
    });

    test('Prueba Rte Fnte CRUD testHappgi - MiHappgi', async ({ page }) => {
        await ejecutarPruebaRteFnteTesthappgi(page, miHappgiPosConfig, ingresarAplicacionMiHappgi);
    });
});
