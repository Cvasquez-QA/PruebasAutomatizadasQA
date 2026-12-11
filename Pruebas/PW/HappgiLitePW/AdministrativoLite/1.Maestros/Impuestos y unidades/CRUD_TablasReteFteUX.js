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

const CODIGO = 'codReteFte';
const DESCRIPCION = 'DESCRIPCIONRETEFUENTE';
const BASE_RTE_FTE = '5314';
const PORCENTAJE_ND = '801';
const PORCENTAJE_DECL = '100';
const BASE_RTE_ICA = '896';
const PORCENTAJE = '5664';
const DESCRIPCION_EDIT = 'NuevaDescripciónReteFuente';
const BASE_RTE_FTE_EDIT = '5000';
const BASE_RTE_ICA_EDIT = '800069';
const PORCENTAJE_EDIT = '8411';

async function ejecutarPrueba(page, config, ingresar) {
    await ingresar(page, config);
    await abrirMaestros(page, 'MAESTRO DE RETENCIÓN');
    await eliminarRegistroSiExiste(page, '#gridTarifasRetenciones', CODIGO);
    await page.locator('#gridTarifasRetenciones .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#txtIntIdRetencion'), CODIGO, {
        reemplazar: false
    });

    await page.locator('#txtTarifasRetencion_Descripcion .dx-texteditor-input').first().click();

    await escribir(page.locator('#txtTarifasRetencion_Descripcion .dx-texteditor-input'), DESCRIPCION, {
        reemplazar: false
    });

    await escribir(page.locator('#txtTarifasRetencion_BaseRteFte .dx-texteditor-input'), BASE_RTE_FTE, {
        reemplazar: false
    });

    await escribir(page.locator('#txtTarifasRetencion_PorcentajeND .dx-texteditor-input'), PORCENTAJE_ND, {
        reemplazar: false
    });

    await escribir(page.locator('#txtTarifasRetencion_PorcentajeDecl .dx-texteditor-input'), PORCENTAJE_DECL, {
        reemplazar: false
    });

    await escribir(page.locator('#txtTarifasRetencion_BaseRteIca .dx-texteditor-input'), BASE_RTE_ICA, {
        reemplazar: false
    });

    await escribir(page.locator('#txtTarifasRetencion_Porcentaje .dx-texteditor-input'), PORCENTAJE, {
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

    await escribir(page.locator('#txtTarifasRetencion_Descripcion .dx-texteditor-input'), DESCRIPCION_EDIT, {
        reemplazar: false
    });

    await page.locator('#txtTarifasRetencion_BaseRteFte .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtTarifasRetencion_BaseRteFte .dx-texteditor-input'), BASE_RTE_FTE_EDIT, {
        reemplazar: false
    });

    await page.locator('#txtTarifasRetencion_BaseRteIca .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtTarifasRetencion_BaseRteIca .dx-texteditor-input'), BASE_RTE_ICA_EDIT, {
        reemplazar: false
    });

    await page.locator('#txtTarifasRetencion_Porcentaje .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtTarifasRetencion_Porcentaje .dx-texteditor-input'), PORCENTAJE_EDIT, {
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

test.describe('Prueba Tablas de Rte Fnte - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteAdminConfig.pagina);
    });

    test('Prueba Rte Fnte CRUD testHappgi - Test HappgiLite', async ({ page }) => {
        await ejecutarPrueba(page, testHappgiLiteAdminConfig, ingresarAplicacion);
    });

    // fixture `Prueba Tablas de Rte Fnte - MiHappgi`
    //     .page(miHappgiAdminConfig.pagina);

    // test('Prueba Rte Fnte CRUD testHappgi - MiHappgi', async t => {
    //     await ejecutarPrueba(t, miHappgiAdminConfig, ingresarAplicacionMiHappgi);
    // });
});
