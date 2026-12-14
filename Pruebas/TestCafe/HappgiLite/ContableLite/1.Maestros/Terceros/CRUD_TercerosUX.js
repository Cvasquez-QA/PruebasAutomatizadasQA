import { Selector } from 'testcafe';
import {
    ingresarAplicacion,
    cerrarSesion,
    abrirMaestros,
    cerrarPestana
} from '../../../../../../Funciones/HelpersHappgi.js';
import { testHappgiLiteContableConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Maestros > Terceros. Antes este archivo era una copia de Actividades Económicas; se reescribió el 14-dic-2026
 * con el formulario real revisado en vivo en Plus (8902) y confirmado en el menú de Lite 8901 con AutContable el 14-dic-2026.
 * Valida que el grid cargue, los obligatorios (Identificación, Primer Apellido, Primer Nombre), las pestañas,
 * el aviso de identificación repetida, el dígito de verificación (900900901 -> 8) y el nombre armado. No guarda:
 * el grid de terceros no permite filtrar/eliminar mientras muestre "System.Web.Http.HttpError" (hallazgo 14-dic-2026),
 * y un tercero creado quedaría sin poder borrarse desde la prueba.
 */
const TERCERO_EXISTENTE = '1000099598';
const ID_NUEVO = '900900901';
const DV_NUEVO = '8';
const APELLIDO = 'PruebaQA';
const NOMBRE = 'TerceroQA';

fixture `Prueba Terceros - Test HappgiLite`
    .page(testHappgiLiteContableConfig.pagina);

test('Prueba Terceros formulario - Test HappgiLite', async t => {
    await ingresarAplicacion(t, testHappgiLiteContableConfig);
    await abrirMaestros(t, 'TERCEROS');
    // El grid debe cargar sin error (14-dic-2026 mostraba "System.Web.Http.HttpError" en test.happgi.com)
    await t
        .wait(5000)
        .expect(Selector('#gridTerceros .dx-error-row').filterVisible().exists).notOk('El grid de terceros muestra error')
        .expect(Selector('#gridTerceros tr.dx-data-row').exists).ok('El grid de terceros no trajo registros', { timeout: 30000 })
        .click(Selector('#gridTerceros .dx-icon.dx-icon-add'))
        .expect(Selector('#frmTercero').filterVisible().exists).ok('No abrió el formulario de terceros', { timeout: 15000 })
        // Validaciones de obligatorios
        .click('#BtnGuardarTercero')
        .expect(Selector('#summary_Terceros').innerText).contains('Identificación requerida', '', { timeout: 10000 })
        .expect(Selector('#summary_Terceros').innerText).contains('Primer Apellido requerido')
        .expect(Selector('#summary_Terceros').innerText).contains('Primer Nombre es requerido');
    // Pestañas del formulario
    for (const pestana of ['Tributaria', 'Parametros', 'General']) {
        await t.click(`#tabs_tercero_${pestana}`).wait(800);
    }
    // Identificación existente: avisa y no deja crear otro
    await t
        .typeText('#txtTercero_Id .dx-texteditor-input', TERCERO_EXISTENTE)
        .pressKey('tab')
        .expect(Selector('.dx-toast-content').withText('Ya existe un tercero').exists).ok('No avisó que el tercero ya existe', { timeout: 15000 })
        // Identificación nueva: calcula el dígito de verificación y arma el nombre (no se guarda)
        .typeText('#txtTercero_Id .dx-texteditor-input', ID_NUEVO, { replace: true })
        .pressKey('tab')
        .wait(2000)
        .expect(Selector('#txtTercero_Dv .dx-texteditor-input').value).eql(DV_NUEVO, 'No calculó el dígito de verificación', { timeout: 10000 })
        .typeText('#txtTercero_PApellido .dx-texteditor-input', APELLIDO)
        .typeText('#txtTercero_PNombre .dx-texteditor-input', NOMBRE)
        .pressKey('tab')
        .wait(1000)
        .expect(Selector('#txtTercero_Nombre .dx-texteditor-input').value).match(new RegExp(`${APELLIDO}.*${NOMBRE}`), 'No armó el nombre del tercero')
        .click('#BtnCancelarTercero');
    await cerrarPestana(t);
    await cerrarSesion(t);
});
