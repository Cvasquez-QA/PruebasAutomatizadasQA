import { Selector } from 'testcafe';
import { abrirMaestros, cerrarPestana, cerrarSesion, eliminarRegistroSiExiste, ingresarAplicacion, ingresarAplicacionMiHappgi } from '../../../../../../Funciones/HelpersHappgi.js';
import { testHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';


const CODIGO = '3276';
const DESCRIPCION = 'MiDescripcionFormadepago';
const NUEVA_DESCRIPCION = 'minuevadescripcionformadepago';

async function ejecutarPruebaFormasDePagoHappgi(t, config, ingresar) {
    await ingresar(t, config);
    await abrirMaestros(t, 'FORMAS DE PAGO');
    await eliminarRegistroSiExiste(t, '#gridFormasPago', CODIGO);
    await t
        .click(Selector('#gridFormasPago .dx-button-content').nth(1))
        .wait(2000)
        .typeText('#txtIntIdFormaPago', CODIGO)
        .typeText('#txtFormaPago_Descripcion .dx-texteditor-input', DESCRIPCION)
        .click(Selector('#txtFormaPago_Grupo .dx-lookup-field'))
        .click(Selector('div').withText('6 - Bono').nth(9))
        .click('#txt_lista_FormaPagoFPagoDian .dx-lookup-field')
        .click(Selector('div').withText('71 - Bonos').nth(9))
        .click('#FormasPago_Banco .dx-lookup-field')
        .click(Selector('.dx-list-item').withText('GENERAL'))
        .click(Selector('#BtnGuardarFormaPago span').withText('Guardar'))
        .wait(3000)
        .expect(Selector('#gridFormasPago td').withText(CODIGO).exists).ok()
        .click(Selector('#gridFormasPago [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1))
        .click('#txtFormaPago_Descripcion .dx-texteditor-input')
        .pressKey('ctrl+a')
        .pressKey('backspace')
        .typeText('#txtFormaPago_Descripcion .dx-texteditor-input', NUEVA_DESCRIPCION)
        .click('#txtFormaPago_Consulta .dx-checkbox-icon')
        .click('#FormasPago_Banco .dx-lookup-field')
        .click(Selector('div').withText('0 - GENERAL').nth(9))
        .click(Selector('#BtnGuardarFormaPago div').withText('Guardar'))
        .wait(2000);
    await eliminarRegistroSiExiste(t, '#gridFormasPago', CODIGO);
    await cerrarPestana(t);
    await cerrarSesion(t);

}

fixture `Prueba Formas de Pago - Test Happgi`
    .page(testHappgiPosConfig.pagina);

test('Prueba Formas de Pago Happgi CRUD - Test Happgi', async t => {
    await ejecutarPruebaFormasDePagoHappgi(t, testHappgiPosConfig, ingresarAplicacion);
});

fixture `Prueba Formas de Pago - MiHappgi`
    .page(miHappgiPosConfig.pagina);

test('Prueba Formas de Pago Happgi CRUD - MiHappgi', async t => {
    await ejecutarPruebaFormasDePagoHappgi(t, miHappgiPosConfig, ingresarAplicacionMiHappgi);
});
