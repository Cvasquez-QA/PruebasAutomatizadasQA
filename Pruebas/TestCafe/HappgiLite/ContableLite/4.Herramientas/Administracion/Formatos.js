import { Selector } from 'testcafe';
import {
    abrirHerramientas,
    cerrarSesion,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    seleccionarOpcion,
    cerrarPestana,
    eliminarRegistroDesdeGrid,
} from '../../../../../../Funciones/HelpersHappgi.js';
import { miHappgiContableConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiLiteContableConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

const CODIGO_FORMATO = '1973';
const TIPO_FORMATO = '1 - Documentos';
const DESCRIPCION = 'midesc';
const DESCRIPCION_EDIT = 'minuevadesc';
const BTN_ACEPTAR_SWAL = Selector('.swal2-popup button').withText('Aceptar').filterVisible();
const BTN_CANCELAR_SWAL = Selector('.swal2-popup button').withText('Cancelar').filterVisible();

// Formulario de Formatos en Happgi Lite (27-nov-2026): Código, Tipo, Descripción, Tipo visualización y Observaciones.
// Ya no tiene "Imprime anexo", "Tipo anexo", "Transacción" ni "Documento" de prueba.
// Al guardar pregunta "¿Desea editar el diseño del formato?": se responde Cancelar.

async function aceptarSiHayMensaje(t) {
    if (await BTN_ACEPTAR_SWAL.with({ timeout: 3000 }).exists) {
        await t.click(BTN_ACEPTAR_SWAL);
    }
}

async function ejecutarPrueba(t, config, ingresar) {
    await ingresar(t, config);
    await t.wait(3000);

    await abrirHerramientas(t, 'FORMATOS');
    // Si quedó el formato de una ejecución anterior, se elimina
    await t
        .typeText(Selector('#gridFormatos .dx-texteditor-input').nth(0), CODIGO_FORMATO)
        .wait(2000);
    if (await Selector('#gridFormatos tr.dx-data-row').withText(CODIGO_FORMATO).exists) {
        await eliminarRegistroDesdeGrid(t, '#gridFormatos');
        await aceptarSiHayMensaje(t);
    }
    await cerrarPestana(t);

    await abrirHerramientas(t, 'FORMATOS');
    await t
        .click('#gridFormatos .dx-icon.dx-icon-add')
        .typeText('#txtFormato_Id .dx-texteditor-input', CODIGO_FORMATO)
        .click('#txtFormato_TipoFormato .dx-lookup-field');
    await seleccionarOpcion(t, TIPO_FORMATO);
    await t
        .typeText('#txtFormato_Descripcion .dx-texteditor-input', DESCRIPCION)
        .click(Selector('#BtnGuardarFormato span').withText('Guardar'))
        .click(BTN_CANCELAR_SWAL)
        .wait(2000);

    await cerrarPestana(t);
    await abrirHerramientas(t, 'FORMATOS');
    await t
        .typeText(Selector('#gridFormatos .dx-texteditor-input').nth(0), CODIGO_FORMATO)
        .wait(2000)
        .expect(Selector('#gridFormatos td').withText(CODIGO_FORMATO).exists).ok('no se creó el formato')
        .click(Selector('#gridFormatos tr.dx-data-row').withText(CODIGO_FORMATO).find('.dx-link-edit.dx-icon-edit'))
        .click('#txtFormato_Descripcion .dx-texteditor-input')
        .pressKey('ctrl+a')
        .pressKey('backspace')
        .typeText('#txtFormato_Descripcion .dx-texteditor-input', DESCRIPCION_EDIT)
        .click(Selector('#BtnGuardarFormato span').withText('Guardar'))
        .click(BTN_CANCELAR_SWAL)
        .wait(3000);

    await cerrarPestana(t);
    await abrirHerramientas(t, 'FORMATOS');
    await t
        .typeText(Selector('#gridFormatos .dx-texteditor-input').nth(0), CODIGO_FORMATO)
        .wait(2000)
        .expect(Selector('#gridFormatos tr.dx-data-row').withText(CODIGO_FORMATO).withText(DESCRIPCION_EDIT).exists).ok('no se editó el formato');
    await eliminarRegistroDesdeGrid(t, '#gridFormatos');
    await aceptarSiHayMensaje(t);
    await cerrarPestana(t);
    await cerrarSesion(t);
}

fixture `Prueba Formatos - Test HappgiLite`
    .page(testHappgiLiteContableConfig.pagina);

test('Prueba Parametros - Formatos - Test HappgiLite', async t => {
    await ejecutarPrueba(t, testHappgiLiteContableConfig, ingresarAplicacion);
});

// fixture `Prueba Formatos - MiHappgi`
//     .page(miHappgiContableConfig.pagina);

// test('Prueba Parametros - Formatos - MiHappgi', async t => {
//     await ejecutarPrueba(t, miHappgiContableConfig, ingresarAplicacionMiHappgi);
// });
