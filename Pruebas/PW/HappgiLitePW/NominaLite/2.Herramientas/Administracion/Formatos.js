import { miHappgiNominaConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiLiteNominaConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import {
    test,
    expect,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    cerrarSesion,
    cerrarPestana,
    eliminarRegistroDesdeGrid,
    escribir,
    existe,
    salirIframe
} from '../../../../../../Funciones/HelpersHappgiPW.js';
import { ingresarFormatos, switchToContextoConSelector } from './HelpersNomina.js';

const CODIGO_FORMATO = '1973';
const DESCRIPCION_INICIAL = 'midesc';
const DESCRIPCION_EDITADA = 'minuevadesc';
const DOCUMENTO_PRUEBA = '10203040';

const ejecutarCrudFormatos = async (page, config, ingresar) => {
    await ingresar(page, config);
    await ingresarFormatos(page);

    await escribir(page.locator('#gridFormatos .dx-texteditor-input'), CODIGO_FORMATO, {
        reemplazar: false
    });

    await page.waitForTimeout(2000);

    if (
        await existe(
            page.locator('#gridFormatos td').filter({
                hasText: CODIGO_FORMATO
            })
        )
    ) {
        await eliminarRegistroDesdeGrid(page, '#gridFormatos');
        await page.waitForTimeout(3000);
    }

    if (await existe(page.locator('.swal2-container.swal2-shown'))) {
        await page
            .locator('.swal2-actions button')
            .filter({
                hasText: 'Aceptar'
            })
            .first()
            .click();

        await page.waitForTimeout(2000);
    }

    await page.locator('#gridFormatos .dx-button-content').nth(1).click();
    await page.waitForTimeout(2000);

    await switchToContextoConSelector(page, '#txtFormato_Id');

    await escribir(page.locator('#txtFormato_Id .dx-texteditor-input'), CODIGO_FORMATO, {
        reemplazar: false
    });

    await page.locator('#txtFormato_TipoFormato .dx-lookup-field').first().click();

    await page
        .locator('div')
        .filter({
            hasText: '1 - Documentos'
        })
        .nth(9)
        .click();

    await escribir(page.locator('#txtFormato_Descripcion .dx-texteditor-input'), DESCRIPCION_INICIAL, {
        reemplazar: false
    });

    await page
        .locator('#txtFormatosNet_ImprimeAnexo span')
        .filter({
            hasText: 'Imprime anexo'
        })
        .first()
        .click();

    await page
        .locator('#txtFormato_TipoAnexo div')
        .filter({
            hasText: 'Pago'
        })
        .nth(1)
        .click();

    await page
        .locator('div')
        .filter({
            hasText: '2 - Pago'
        })
        .nth(19)
        .click();

    await page.locator('#txtFormato_TransaccionPrueba .dx-lookup-field').first().click();

    await page
        .locator('div')
        .filter({
            hasText: '01 - FACTURA DE VENTA ELECTRÓNICA'
        })
        .nth(9)
        .click();

    await escribir(page.locator('#txtFormato_DocumentoPrueba .dx-texteditor-input'), DOCUMENTO_PRUEBA, {
        reemplazar: false
    });

    await page
        .locator('#BtnGuardarFormato span')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page
        .locator('button')
        .filter({
            hasText: 'Cancelar'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);

    await cerrarPestana(page);
    await ingresarFormatos(page);

    await escribir(page.locator('#gridFormatos .dx-texteditor-input'), CODIGO_FORMATO, {
        reemplazar: false
    });

    await page.waitForTimeout(2000);

    await expect(
        page
            .locator('#gridFormatos td')
            .filter({
                hasText: CODIGO_FORMATO
            })
            .first(),
        'No se creó el formato'
    ).toBeAttached();

    await page.locator('#gridFormatos [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1).click();

    await page.locator('#txtFormato_Descripcion .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtFormato_Descripcion .dx-texteditor-input'), DESCRIPCION_EDITADA, {
        reemplazar: false
    });

    await page
        .locator('#BtnGuardarFormato div')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page
        .locator('button')
        .filter({
            hasText: 'Cancelar'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);

    await cerrarPestana(page);
    await ingresarFormatos(page);

    await escribir(page.locator('#gridFormatos .dx-texteditor-input'), CODIGO_FORMATO, {
        reemplazar: false
    });

    await page.waitForTimeout(2000);

    await page.locator('#gridFormatos [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1).click();

    await expect(
        page.locator('#txtFormato_Descripcion .dx-texteditor-input').first(),
        'No se guardó la edición'
    ).toHaveValue(DESCRIPCION_EDITADA);

    await page
        .locator('button')
        .filter({
            hasText: 'Cancelar'
        })
        .first()
        .click();

    await eliminarRegistroDesdeGrid(page, '#gridFormatos');
    await page.waitForTimeout(2000);
    await salirIframe(page);
    await cerrarSesion(page);
};

test.describe('Prueba Formatos Happgi Nomina - Mi Happgi 8893', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiNominaConfig.pagina);
    });

    test('[Mi Happgi 8893] Formatos - CRUD y persistencia', async ({ page }) => {
        await ejecutarCrudFormatos(page, miHappgiNominaConfig, ingresarAplicacionMiHappgi);
    });
});

test.describe('Prueba Formatos Happgi Nomina - Test HappgiLite 8901', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteNominaConfig.pagina);
    });

    test('[Test HappgiLite 8901] Formatos - CRUD y persistencia', async ({ page }) => {
        await ejecutarCrudFormatos(page, testHappgiLiteNominaConfig, ingresarAplicacion);
    });
});
