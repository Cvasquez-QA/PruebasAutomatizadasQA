import { Selector } from 'testcafe';
import { abrirMaestros, cerrarPestana, cerrarSesion, eliminarRegistroSiExiste, ingresarAplicacion, eliminarRegistroDesdeGrid, ingresarAplicacionMiHappgi } from '../../../../../../Funciones/HelpersHappgi.js';
import { testHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
const CODIGO = 'mibanco123';

async function ejecutarPruebaBancoHappgiTest(t, config, ingresar) {
    await ingresar(t, config);
    await abrirMaestros(t, 'BANCOS');
    await eliminarRegistroSiExiste(t, '#gridBancos', CODIGO)
        await t
        .click('#gridBancos .dx-icon.dx-icon-add')
    //Se ingresa la información para la creación del banco
        .typeText('#txtBancos_Codigofoco', CODIGO)  
        .typeText('#txtBancos_Descripcion .dx-texteditor-input', 'midescripcion')
        .click(Selector('#BtnActualizarBanco span').withText('Guardar'))
        // .click(Selector('.swal2-actions button').withText('Aceptar'))
        .wait(2000)
    //Se valida la creación
        .expect(Selector('#gridBancos td').withText(CODIGO).exists).ok()
    //Se edita
        .click(Selector('#gridBancos [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1))
        .click('#txtBancos_Consecutivo .dx-texteditor-input')
        .pressKey('ctrl+a')
        .pressKey('backspace')
        .typeText('#txtBancos_Consecutivo .dx-texteditor-input', '1212')
        .click(Selector('#txtBancos_AutoIncremento span').withText('AutoIncremento'))
        .click(Selector('#txtMaestroBancos_CuentaPCGA div'))
        .click(Selector('div').withText('1 - ACTIVO').nth(9))
        .click(Selector('#txtMaestroBancos_CuentaNIIF div'))
        .click(Selector('div').withText('1 - ACTIVO').nth(19))
        .click(Selector('#txtBancos_Tipo div'))
        .click(Selector('div').withText('Ahorros').nth(9))
        .click('#txtBancos_NroCuenta .dx-texteditor-input')
        .pressKey('ctrl+a')
        .pressKey('backspace')
        .typeText('#txtBancos_NroCuenta .dx-texteditor-input', '24006124298')
        .click(Selector('#txtMaestroBancos_EntidadFin .dx-lookup-field'))
        .click(Selector('div').withText('07 - BANCOLOMBIA').nth(9))
        .click(Selector('#txtMaestroBancos_Tercero .dx-lookup-field'))
        .typeText(Selector('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input'), 'general')
        .click(Selector('[data-bind="dxControlsDescendantBindings: true"] div').withText('0 - GENERAL').nth(8))
        .click(Selector('#txtBancos_Formato .dx-lookup-field'))
        .click(Selector('[data-bind="dxControlsDescendantBindings: true"] div').withText('4 - BancolombiaSAP').nth(8))
        .click(Selector('#txtMaestroBancos_CCosto .dx-lookup-field'))
        .typeText(Selector('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input'), 'general')
        //.click(Selector('.dx-list-item').withText('0 - GENERAL'))
        .click(Selector('[data-bind="dxControlsDescendantBindings: true"] div').withText('0 - GENERAL').nth(8))
        .click(Selector('#txtBancos_Red .dx-radiobutton-icon').nth(1))
        .click(Selector('#BtnActualizarBanco span').withText('Guardar'))
        // .click(Selector('.swal2-actions button').withText('Aceptar'))
    //Se elimina
        .wait(3000);
    await eliminarRegistroDesdeGrid(t, '#gridBancos');
    await cerrarPestana(t);
    await cerrarSesion(t);

}

fixture `Prueba - Test Happgi`
    .page(testHappgiPosConfig.pagina);

test('Prueba Banco CRUD happgi test - Test Happgi', async t => {
    await ejecutarPruebaBancoHappgiTest(t, testHappgiPosConfig, ingresarAplicacion);
});

fixture `Prueba - MiHappgi`
    .page(miHappgiPosConfig.pagina);

test('Prueba Banco CRUD happgi test - MiHappgi', async t => {
    await ejecutarPruebaBancoHappgiTest(t, miHappgiPosConfig, ingresarAplicacionMiHappgi);
});
