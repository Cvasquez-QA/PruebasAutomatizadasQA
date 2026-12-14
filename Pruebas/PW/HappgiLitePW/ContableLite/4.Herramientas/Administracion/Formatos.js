import {
    test,
    expect,
    abrirHerramientas,
    cerrarSesion,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    seleccionarOpcion,
    cerrarPestana,
    eliminarRegistroDesdeGrid,
    escribir,
    existe
} from '../../../../../../Funciones/HelpersHappgiPW.js';
import { miHappgiContableConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiLiteContableConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

const CODIGO_FORMATO = '1973';
const TIPO_FORMATO = '1 - Documentos';
const DESCRIPCION = 'midesc';
const DESCRIPCION_EDIT = 'minuevadesc';
const BTN_ACEPTAR_SWAL = page =>
    page
        .locator('.swal2-popup button')
        .filter({
            hasText: 'Aceptar'
        })
        .filter({
            visible: true
        });
const BTN_CANCELAR_SWAL = page =>
    page
        .locator('.swal2-popup button')
        .filter({
            hasText: 'Cancelar'
        })
        .filter({
            visible: true
        });

// Formulario de Formatos en Happgi Lite (27-nov-2026): Código, Tipo, Descripción, Tipo visualización y Observaciones.
// Ya no tiene "Imprime anexo", "Tipo anexo", "Transacción" ni "Documento" de prueba.
// Al guardar pregunta "¿Desea editar el diseño del formato?": se responde Cancelar.

async function aceptarSiHayMensaje(page) {
    if (await existe(BTN_ACEPTAR_SWAL(page), 3000)) {
        await BTN_ACEPTAR_SWAL(page).first().click();
    }
}

async function ejecutarPrueba(page, config, ingresar) {
    await ingresar(page, config);
    await page.waitForTimeout(3000);

    await abrirHerramientas(page, 'FORMATOS');

    // Si quedó el formato de una ejecución anterior, se elimina
    await escribir(page.locator('#gridFormatos .dx-texteditor-input').nth(0), CODIGO_FORMATO, {
        reemplazar: false
    });

    await page.waitForTimeout(2000);
    if (
        await existe(
            page.locator('#gridFormatos tr.dx-data-row').filter({
                hasText: CODIGO_FORMATO
            })
        )
    ) {
        await eliminarRegistroDesdeGrid(page, '#gridFormatos');
        await aceptarSiHayMensaje(page);
    }
    await cerrarPestana(page);

    await abrirHerramientas(page, 'FORMATOS');
    await page.locator('#gridFormatos .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#txtFormato_Id .dx-texteditor-input'), CODIGO_FORMATO, {
        reemplazar: false
    });

    await page.locator('#txtFormato_TipoFormato .dx-lookup-field').first().click();
    await seleccionarOpcion(page, TIPO_FORMATO);

    await escribir(page.locator('#txtFormato_Descripcion .dx-texteditor-input'), DESCRIPCION, {
        reemplazar: false
    });

    await page
        .locator('#BtnGuardarFormato span')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await BTN_CANCELAR_SWAL(page).first().click();
    await page.waitForTimeout(2000);

    await cerrarPestana(page);
    await abrirHerramientas(page, 'FORMATOS');

    await escribir(page.locator('#gridFormatos .dx-texteditor-input').nth(0), CODIGO_FORMATO, {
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
        'no se creó el formato'
    ).toBeAttached();

    await page
        .locator('#gridFormatos tr.dx-data-row')
        .filter({
            hasText: CODIGO_FORMATO
        })
        .locator('.dx-link-edit.dx-icon-edit')
        .first()
        .click();

    await page.locator('#txtFormato_Descripcion .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtFormato_Descripcion .dx-texteditor-input'), DESCRIPCION_EDIT, {
        reemplazar: false
    });

    await page
        .locator('#BtnGuardarFormato span')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await BTN_CANCELAR_SWAL(page).first().click();
    await page.waitForTimeout(3000);

    await cerrarPestana(page);
    await abrirHerramientas(page, 'FORMATOS');

    await escribir(page.locator('#gridFormatos .dx-texteditor-input').nth(0), CODIGO_FORMATO, {
        reemplazar: false
    });

    await page.waitForTimeout(2000);

    await expect(
        page
            .locator('#gridFormatos tr.dx-data-row')
            .filter({
                hasText: CODIGO_FORMATO
            })
            .filter({
                hasText: DESCRIPCION_EDIT
            })
            .first(),
        'no se editó el formato'
    ).toBeAttached();

    await eliminarRegistroDesdeGrid(page, '#gridFormatos');
    await aceptarSiHayMensaje(page);
    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba Formatos - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteContableConfig.pagina);
    });

    test('Prueba Parametros - Formatos - Test HappgiLite', async ({ page }) => {
        await ejecutarPrueba(page, testHappgiLiteContableConfig, ingresarAplicacion);
    });

    // fixture `Prueba Formatos - MiHappgi`
    //     .page(miHappgiContableConfig.pagina);

    // test('Prueba Parametros - Formatos - MiHappgi', async t => {
    //     await ejecutarPrueba(t, miHappgiContableConfig, ingresarAplicacionMiHappgi);
    // });
});
