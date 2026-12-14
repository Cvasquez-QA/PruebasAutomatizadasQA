import { Selector } from 'testcafe';
import {
    ingresarAplicacion,
    abrirMaestros,
    seleccionarOpcion,
    eliminarRegistroSiExiste,
    cerrarSesion,
    cerrarPestana,
    eliminarRegistroDesdeGrid,
    ingresarAplicacionMiHappgi,
} from '../../../../../../Funciones/HelpersHappgi.js';
import { miHappgiAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiLiteAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

const CODIGO = '3276';
const DESCRIPCION = 'MiDescripcionFormadepago';
const OPCION_GRUPO_BONO = '6 - Bono';
const OPCION_FORMA_PAGO_DIAN = '71 - Bonos';
const OPCION_BANCO_GENERAL = 'GENERAL';
const DESCRIPCION_EDIT = 'minuevadescripcionformadepago';
const OPCION_BANCO_GENERAL_EDIT = '0 - GENERAL';

async function ejecutarPrueba(t, config, ingresar) {
    await ingresar(t, config);
        await abrirMaestros(t, 'FORMAS DE PAGO');
        await eliminarRegistroSiExiste(t, '#gridFormasPago', CODIGO);
        await t
            .click(Selector('#gridFormasPago .dx-button-content').nth(1))
            .wait(2000)
            .typeText('#txtIntIdFormaPago', CODIGO)
            .typeText('#txtFormaPago_Descripcion .dx-texteditor-input', DESCRIPCION)
            .click(Selector('#txtFormaPago_Grupo .dx-lookup-field'))
            ;
    await seleccionarOpcion(t, OPCION_GRUPO_BONO);
    await t
            .click('#txt_lista_FormaPagoFPagoDian .dx-lookup-field')
            ;
    await seleccionarOpcion(t, OPCION_FORMA_PAGO_DIAN);
    await t
            .click('#FormasPago_Banco .dx-lookup-field')
            ;
    await seleccionarOpcion(t, OPCION_BANCO_GENERAL);
    await t
            .click(Selector('#BtnGuardarFormaPago span').withText('Guardar'))
            .wait(3000)
            .expect(Selector('#gridFormasPago td').withText(CODIGO).exists).ok()
            .click(Selector('#gridFormasPago [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1))
            .click('#txtFormaPago_Descripcion .dx-texteditor-input')
            .pressKey('ctrl+a')
            .pressKey('backspace')
            .typeText('#txtFormaPago_Descripcion .dx-texteditor-input', DESCRIPCION_EDIT)
            .click('#txtFormaPago_Consulta .dx-checkbox-icon')
            .click('#FormasPago_Banco .dx-lookup-field')
            ;
    await seleccionarOpcion(t, OPCION_BANCO_GENERAL_EDIT);
    await t
            .click(Selector('#BtnGuardarFormaPago div').withText('Guardar'))
            .wait(2000);
        await eliminarRegistroDesdeGrid(t, '#gridFormasPago');
        await cerrarPestana(t);
        await cerrarSesion(t);
}

fixture `Prueba Formas de Pago - Test HappgiLite`
    .page(testHappgiLiteAdminConfig.pagina);

test('Prueba Formas de Pago testHappgi CRUD - Test HappgiLite', async t => {
    await ejecutarPrueba(t, testHappgiLiteAdminConfig, ingresarAplicacion);
});

// fixture `Prueba Formas de Pago - MiHappgi`
//     .page(miHappgiAdminConfig.pagina);

// test('Prueba Formas de Pago testHappgi CRUD - MiHappgi', async t => {
//     await ejecutarPrueba(t, miHappgiAdminConfig, ingresarAplicacionMiHappgi);
// });
