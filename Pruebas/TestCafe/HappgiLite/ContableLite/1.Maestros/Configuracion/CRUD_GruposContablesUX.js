import { Selector } from 'testcafe';
import {
    ingresarAplicacion,
    cerrarSesion,
    abrirMaestros,
    cerrarPestana,
    eliminarRegistroSiExiste
} from '../../../../../../Funciones/HelpersHappgi.js';
import { testHappgiLiteContableConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Contable > Maestros > Grupos Contables. Grabada en vivo el 14-dic-2026 en Plus (8902) y pantalla/grid confirmados en Lite 8901 (AutContable).
 * Código numérico (el ERP rechaza letras: "El código no debe contener letras ni caracteres especiales").
 * Crea el grupo 99, edita la descripción (el código queda de solo lectura) y lo elimina.
 * El grid no se refresca solo después de eliminar: se usa el botón Actualizar.
 */
const GRID = '#gridGruposContables';
const CODIGO = '99';
const DESCRIPCION = 'GrupoContableQA';
const DESCRIPCION_EDIT = 'GrupoContableQAEditado';

const fila = texto => Selector(`${GRID} tr.dx-data-row`).withText(texto);
const btnActualizar = Selector(`${GRID} .dx-toolbar .dx-button[aria-label="refresh"]`);

fixture `Prueba Grupos Contables - Test HappgiLite`
    .page(testHappgiLiteContableConfig.pagina);

test('Prueba Grupos Contables CRUD - Test HappgiLite', async t => {
    await ingresarAplicacion(t, testHappgiLiteContableConfig);
    await abrirMaestros(t, 'Grupos Contables');
    await t.expect(Selector(GRID).with({ timeout: 20000 }).visible).ok('No cargó el grid de Grupos Contables');
    await eliminarRegistroSiExiste(t, GRID, CODIGO);
    await t.click(btnActualizar).wait(2000);

    // Crear
    await t
        .click(Selector(`${GRID} .dx-toolbar .dx-button[aria-label="add"]`))
        .typeText('#txtGrupoContable_Id .dx-texteditor-input', CODIGO, { replace: true })
        .typeText('#txtGrupoContable_Descripcion .dx-texteditor-input', DESCRIPCION, { replace: true })
        .click('#BtnGuardarGrupoContable')
        .expect(fila(DESCRIPCION).with({ timeout: 15000 }).exists).ok('El grupo contable no quedó en el grid');

    // Editar
    await t
        .click(fila(DESCRIPCION).find('.dx-link-edit.dx-icon-edit'))
        .expect(Selector('#txtGrupoContable_Id .dx-texteditor-input').hasAttribute('readonly')).ok('El código debe quedar de solo lectura al editar')
        .typeText('#txtGrupoContable_Descripcion .dx-texteditor-input', DESCRIPCION_EDIT, { replace: true })
        .click('#BtnGuardarGrupoContable')
        .expect(fila(DESCRIPCION_EDIT).with({ timeout: 15000 }).exists).ok('No se guardó la descripción editada');

    // Eliminar
    await eliminarRegistroSiExiste(t, GRID, DESCRIPCION_EDIT, 1);
    await t
        .click(btnActualizar)
        .expect(fila(DESCRIPCION_EDIT).with({ timeout: 15000 }).exists).notOk('El grupo contable no se eliminó');
    await cerrarPestana(t);
    await cerrarSesion(t);
});
