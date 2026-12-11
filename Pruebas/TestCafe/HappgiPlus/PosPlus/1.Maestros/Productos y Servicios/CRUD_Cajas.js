import { Selector } from 'testcafe';
import { abrirMaestros, cerrarPestana, cerrarSesion, eliminarRegistroSiExiste, ingresarAplicacion, eliminarRegistroDesdeGrid, ingresarAplicacionMiHappgi } from '../../../../../../Funciones/HelpersHappgi.js';
import { testHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

const CODIGO = 'miCaja123';

async function ejecutarPruebaCajasTesthappgi(t, config, ingresar) {
    await ingresar(t, config);
    await abrirMaestros(t, 'CAJAS');
    await eliminarRegistroSiExiste(t, '#gridCajas', CODIGO);
        await t
        .click('#gridCajas .dx-icon.dx-icon-add')
        //Se ingresan los datos de la caja
        .wait(3000)
        .typeText('#txtCajas_StrIdCaja', CODIGO)
        .typeText('#txtCajas_StrDescripcion .dx-texteditor-input', 'descCajaPos')
        .typeText('#txtCajas_IntTopeRetiro .dx-texteditor-input', '5000000')
        .typeText('#txtCajas_IntValorTope .dx-texteditor-input', '5000000')
       
        .doubleClick('#txtCajas_IntEstado .dx-switch-handle')
        .typeText('#txtCajas_StrPlacaCaja .dx-texteditor-input', 'miPlacaCaja123')
        .typeText('#txtCajas_StrUbicacionCaja .dx-texteditor-input', 'miUbicacion123')
        .typeText('#txtCajas_StrTipoCaja .dx-texteditor-input', 'miTipo1')
        .click(Selector('#BtnGuardarCajas span').withText('Guardar'))

        .click('#gridUsuariosCaja .dx-icon.dx-icon-edit-button-addrow')
        .click(Selector('#gridUsuariosCaja .dx-dropdowneditor-icon').nth(1))
        .typeText(Selector('#gridUsuariosCaja .dx-texteditor-input').nth(1), 'cvasquez')
        .wait(2000)
        .click(Selector('.dx-item-content').withText('cvasquez'))
        .click('#gridUsuariosCaja .dx-link.dx-link-save.dx-icon-save.dx-link-icon')
        .click('#tabs_Cajas_Vendedores')
        .click('#gridVendedoresCaja .dx-icon.dx-icon-edit-button-addrow')
        .typeText(Selector('#gridVendedoresCaja .dx-texteditor-input').nth(1), 'GENERAL')
        .wait(2000)
        .click(Selector('.dx-item-content').withText('0 - GENERAL'))
        .click('#gridVendedoresCaja .dx-link.dx-link-save.dx-icon-save.dx-link-icon')
        .click(Selector('#BtnGuardarCajas div').withText('Guardar'))

        .wait(3000)
    //Se valida la creación
        .expect((Selector('#gridCajas td').withText('5.000.000')).exists).ok('No se creó el registro')
        .wait(2000)
    //Se edita
        .click(Selector('#gridCajas [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1))
        .click('#Cajas_StrDescripcion')
        .pressKey('ctrl+a')
        .pressKey('backspace')
        .typeText('#Cajas_StrDescripcion', 'nuevaDesc')
        .click('#txtCajas_IntTopeRetiro .dx-texteditor-input')
        .pressKey('ctrl+a')
        .pressKey('backspace')
        .typeText('#txtCajas_IntTopeRetiro .dx-texteditor-input', '8000000')
        .click('#txtCajas_IntValorTope .dx-texteditor-input')
        .pressKey('ctrl+a')
        .pressKey('backspace')
        .typeText('#txtCajas_IntValorTope .dx-texteditor-input', '4000000')
        .wait(10000)
        .click('#gridUsuariosCaja .dx-link.dx-link-delete.dx-icon-trash.dx-link-icon')
        .wait(2000)
        .click(Selector('[data-bind="dxControlsDescendantBindings: true"] .dx-button-content'))
        .wait(3000)
        .click('#tabs_Cajas_Vendedores')
        .click('#gridVendedoresCaja .dx-link.dx-link-delete.dx-icon-trash.dx-link-icon')
        .wait(1500)
        .click(Selector('[data-bind="dxControlsDescendantBindings: true"] .dx-button-content'))
        .wait(3000)
        .click(Selector('#BtnGuardarCajas span').withText('Guardar'))
    //SE VALIDA ACTUALIZACION
        .wait(2000)
        .expect((Selector('#gridCajas td').withText('4.000.000')).exists).ok('No se ACTUALIZO el registro')
        
    //Se elimina
        ;
    await eliminarRegistroDesdeGrid(t, '#gridCajas');
    await cerrarPestana(t);
    await cerrarSesion(t);

}

fixture `Prueba - Test Happgi`
    .page(testHappgiPosConfig.pagina);

test('Prueba CRUD Cajas TestHappgi - Test Happgi', async t => {
    await ejecutarPruebaCajasTesthappgi(t, testHappgiPosConfig, ingresarAplicacion);
});

fixture `Prueba - MiHappgi`
    .page(miHappgiPosConfig.pagina);

test('Prueba CRUD Cajas TestHappgi - MiHappgi', async t => {
    await ejecutarPruebaCajasTesthappgi(t, miHappgiPosConfig, ingresarAplicacionMiHappgi);
});
