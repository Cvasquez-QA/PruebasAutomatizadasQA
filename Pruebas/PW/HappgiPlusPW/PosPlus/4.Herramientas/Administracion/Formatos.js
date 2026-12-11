import {
    test,
    expect,
    abrirHerramientas,
    cerrarSesion,
    ingresarAplicacion,
    seleccionarOpcion,
    cerrarPestana,
    eliminarRegistroDesdeGrid,
    ingresarAplicacionMiHappgi,
    escribir
} from '../../../../../../Funciones/HelpersHappgiPW.js';
import { testHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

const CODIGO_FORMATO = '1973';
const TIPO_FORMATO = '1 - Documentos';
const DESCRIPCION = 'midesc';
const TIPO_ANEXO = '2 - Pago';
const TRANSACCION_PRUEBA = '01 - FACTURA DE VENTA ELECTRÓNICA';
const DOCUMENTO_PRUEBA = '10203040';
const DESCRIPCION_EDIT = 'minuevadesc';

async function ejecutarPruebaParametrosFormatos(page, config, ingresar) {
    await ingresar(page, config);
    await abrirHerramientas(page, 'FORMATOS');
    await page.locator('#gridFormatos .dx-button-content').nth(1).click();

    await escribir(page.locator('#txtIntIdFormato'), CODIGO_FORMATO, {
        reemplazar: false
    });

    await page.locator('#txtFormato_TipoFormato .dx-lookup-field').first().click();
    await seleccionarOpcion(page, TIPO_FORMATO);

    await escribir(page.locator('#txtFormato_Descripcion .dx-texteditor-input'), DESCRIPCION, {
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

    await seleccionarOpcion(page, TIPO_ANEXO);
    await page.locator('#txtFormato_TransaccionPrueba .dx-lookup-field').first().click();
    await seleccionarOpcion(page, TRANSACCION_PRUEBA);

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

    await cerrarPestana(page);
    await abrirHerramientas(page, 'FORMATOS');

    await escribir(page.locator('#gridFormatos .dx-texteditor-input'), CODIGO_FORMATO, {
        reemplazar: false
    });

    await expect(
        page
            .locator('#gridFormatos td')
            .filter({
                hasText: CODIGO_FORMATO
            })
            .first(),
        'no se creó el formato'
    ).toBeAttached();

    await page.waitForTimeout(1000);

    await page.locator('#gridFormatos [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(2).click();

    await page.locator('#txtFormato_Descripcion .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtFormato_Descripcion .dx-texteditor-input'), DESCRIPCION_EDIT, {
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

    await page.waitForTimeout(3000);
    await eliminarRegistroDesdeGrid(page, '#gridFormatos');
    await page.locator('#gridFormatos .dx-icon.dx-icon-refresh').first().click();
    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba Formatos - Test Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiPosConfig.pagina);
    });

    test('Prueba Parametros - Formatos - Test Happgi', async ({ page }) => {
        await ejecutarPruebaParametrosFormatos(page, testHappgiPosConfig, ingresarAplicacion);
    });
});

test.describe('Prueba Formatos - MiHappgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiPosConfig.pagina);
    });

    test('Prueba Parametros - Formatos - MiHappgi', async ({ page }) => {
        await ejecutarPruebaParametrosFormatos(page, miHappgiPosConfig, ingresarAplicacionMiHappgi);
    });
});
