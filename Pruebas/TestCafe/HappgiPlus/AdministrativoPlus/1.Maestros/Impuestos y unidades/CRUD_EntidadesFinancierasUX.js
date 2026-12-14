import { Selector } from 'testcafe';
import {
    ingresarAplicacion,
    cerrarSesion,
    abrirMaestros,
    eliminarRegistroSiExiste,
    eliminarRegistroDesdeGrid,
    cerrarPestana
} from '../../../../../../Funciones/HelpersHappgi.js';
import { testHappgiAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Maestros > Entidades Financieras: crear, editar y eliminar. Formulario revisado en vivo el 14-dic-2026 (empresa 8902, AutAdmin):
 * código #txtIdEntidadfoco, descripción, código ACH y Guardar #BtnActualizarEntidadFinanciera.
 */
const CODIGO = 'QA9';
const DESCRIPCION = 'EntidadQA';
const DESCRIPCION_EDIT = 'EntidadQAEditada';
const CODIGO_ACH = '9999';
const MENSAJE_GUARDADO = 'Registro almacenado con éxito';
const MENSAJE_ELIMINADO = 'Registro eliminado con éxito';

fixture `Prueba Entidades Financieras - Test Happgi`
    .page(testHappgiAdminConfig.pagina);

test('Prueba Entidades Financieras CRUD - Test Happgi', async t => {
    await ingresarAplicacion(t, testHappgiAdminConfig);
    await abrirMaestros(t, 'ENTIDADES FINANCIERAS');
    await eliminarRegistroSiExiste(t, '#gridEntidadesFinancieras', CODIGO);
    await t
        .click(Selector('#gridEntidadesFinancieras .dx-icon.dx-icon-add'))
        .typeText('#txtIdEntidadfoco', CODIGO)
        .typeText('#txtEntidadFinanciera_Descripcion .dx-texteditor-input', DESCRIPCION)
        .typeText('#txtEntidadFinanciera_CodigoAch .dx-texteditor-input', CODIGO_ACH)
        .click('#BtnActualizarEntidadFinanciera')
        .expect(Selector('.dx-toast-content').withText(MENSAJE_GUARDADO).exists).ok('No guardó la entidad', { timeout: 15000 });
    if (await Selector('#BtnCancelarEntidadFinanciera').filterVisible().exists) {
        await t.click('#BtnCancelarEntidadFinanciera');
    }
    await t
        .wait(1500)
        .typeText(Selector('#gridEntidadesFinancieras .dx-texteditor-input').nth(0), CODIGO, { replace: true })
        .wait(2000)
        .expect(Selector('#gridEntidadesFinancieras td').withText(CODIGO).exists).ok('La entidad no aparece en el grid')
        // Editar la descripción
        .click(Selector('#gridEntidadesFinancieras [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1))
        .typeText('#txtEntidadFinanciera_Descripcion .dx-texteditor-input', DESCRIPCION_EDIT, { replace: true })
        .click('#BtnActualizarEntidadFinanciera')
        .expect(Selector('.dx-toast-content').withText(MENSAJE_GUARDADO).exists).ok('No actualizó la entidad', { timeout: 15000 });
    if (await Selector('#BtnCancelarEntidadFinanciera').filterVisible().exists) {
        await t.click('#BtnCancelarEntidadFinanciera');
    }
    await t.wait(1500);
    // Eliminar
    await eliminarRegistroDesdeGrid(t, '#gridEntidadesFinancieras');
    await t.expect(Selector('.dx-toast-content').withText(MENSAJE_ELIMINADO).exists).ok('No eliminó la entidad', { timeout: 15000 });
    await cerrarPestana(t);
    await cerrarSesion(t);
});
