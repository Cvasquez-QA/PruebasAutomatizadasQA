import { miHappgiNominaConfig } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiLiteNominaConfig } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import {
    test,
    expect,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    cerrarSesion,
    seleccionarOpcion,
    escribir,
    existe,
    salirIframe
} from '../../../../../../../Funciones/HelpersHappgiPW.js';
import { ingresarParametros, editarParametros, reabrirParametros } from '../HelpersNomina.js';

const CODIGO_PLANTILLA = 'pruebaNomina';
const TAB_PLANTILLA = '#tabs_parametros_Plantilla';
const TIPO_PLANTILLA = 'Nómina';
const MENSAJE_INICIAL = 'pruebaMensajeNomina';
const MENSAJE_EDITADO = 'nuevoMensajeNomina';

const ejecutarCrudPlantillas = async (page, config, ingresar) => {
    await ingresar(page, config);
    await ingresarParametros(page, TAB_PLANTILLA);
    await editarParametros(page);

    await page.locator('#gridParametrosGeneralesPlantillas .dx-dropdowneditor-icon').first().click();
    await seleccionarOpcion(page, TIPO_PLANTILLA);

    await escribir(page.locator('#gridParametrosGeneralesPlantillas .dx-texteditor-input').nth(1), CODIGO_PLANTILLA, {
        reemplazar: false
    });

    await page.waitForTimeout(2000);

    if (
        await existe(
            page.locator('#gridParametrosGeneralesPlantillas td').filter({
                hasText: CODIGO_PLANTILLA
            })
        )
    ) {
        await page
            .locator('#gridParametrosGeneralesPlantillas .dx-link.dx-link-delete.dx-icon-trash.dx-link-icon')
            .first()
            .click();

        await page
            .locator('span')
            .filter({
                hasText: 'Sí'
            })
            .first()
            .click();

        await page.waitForTimeout(2000);
    }

    await page.locator('#gridParametrosGeneralesPlantillas .dx-icon.dx-icon-edit-button-addrow').first().click();
    await page.locator('#gridParametrosGeneralesPlantillas .dx-texteditor-input').nth(3).click();
    await seleccionarOpcion(page, TIPO_PLANTILLA);

    await escribir(page.locator('#gridParametrosGeneralesPlantillas .dx-texteditor-input').nth(4), CODIGO_PLANTILLA, {
        reemplazar: false
    });

    await escribir(page.locator('#gridParametrosGeneralesPlantillas .dx-texteditor-input').nth(5), MENSAJE_INICIAL, {
        reemplazar: false
    });

    await page
        .locator('#gridParametrosGeneralesPlantillas .dx-link.dx-link-save.dx-icon-save.dx-link-icon')
        .first()
        .click();

    await page.waitForTimeout(2000);
    await page.locator('#gridParametrosGeneralesPlantillas .dx-dropdowneditor-icon').first().click();
    await seleccionarOpcion(page, TIPO_PLANTILLA);

    await escribir(page.locator('#gridParametrosGeneralesPlantillas .dx-texteditor-input').nth(1), CODIGO_PLANTILLA, {
        reemplazar: false
    });

    await page.waitForTimeout(2000);

    await expect(
        page
            .locator('#gridParametrosGeneralesPlantillas td')
            .filter({
                hasText: CODIGO_PLANTILLA
            })
            .first(),
        'No existe el registro'
    ).toBeAttached();

    await page
        .locator('#gridParametrosGeneralesPlantillas .dx-link.dx-link-edit.dx-icon-edit.dx-link-icon')
        .first()
        .click();

    await page.locator('#gridParametrosGeneralesPlantillas .dx-texteditor-input').nth(5).click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#gridParametrosGeneralesPlantillas .dx-texteditor-input').nth(5), MENSAJE_EDITADO, {
        reemplazar: false
    });

    await page
        .locator('#gridParametrosGeneralesPlantillas .dx-link.dx-link-save.dx-icon-save.dx-link-icon')
        .first()
        .click();

    await page
        .locator('#PanelParametrosGenerales div')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);

    await page
        .locator('.swal2-actions button')
        .filter({
            hasText: 'Aceptar'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);

    await reabrirParametros(page, TAB_PLANTILLA);

    await page.locator('#gridParametrosGeneralesPlantillas .dx-dropdowneditor-icon').first().click();
    await seleccionarOpcion(page, TIPO_PLANTILLA);

    await escribir(page.locator('#gridParametrosGeneralesPlantillas .dx-texteditor-input').nth(1), CODIGO_PLANTILLA, {
        reemplazar: false
    });

    await page.waitForTimeout(2000);

    await expect(
        page
            .locator('#gridParametrosGeneralesPlantillas td')
            .filter({
                hasText: MENSAJE_EDITADO
            })
            .first(),
        'No se guardó la edición'
    ).toBeAttached();

    await page
        .locator('#gridParametrosGeneralesPlantillas .dx-link.dx-link-delete.dx-icon-trash.dx-link-icon')
        .first()
        .click();

    await page
        .locator('span')
        .filter({
            hasText: 'Sí'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);
    await salirIframe(page);
    await cerrarSesion(page);
};

test.describe('Prueba Parametros Plantillas Nomina - Mi Happgi 8893', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiNominaConfig.pagina);
    });

    test('[Mi Happgi 8893] Parametros Plantillas - CRUD y persistencia', async ({ page }) => {
        await ejecutarCrudPlantillas(page, miHappgiNominaConfig, ingresarAplicacionMiHappgi);
    });
});

test.describe('Prueba Parametros Plantillas Nomina - Test HappgiLite 8901', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteNominaConfig.pagina);
    });

    test('[Test HappgiLite 8901] Parametros Plantillas - CRUD y persistencia', async ({ page }) => {
        await ejecutarCrudPlantillas(page, testHappgiLiteNominaConfig, ingresarAplicacion);
    });
});
