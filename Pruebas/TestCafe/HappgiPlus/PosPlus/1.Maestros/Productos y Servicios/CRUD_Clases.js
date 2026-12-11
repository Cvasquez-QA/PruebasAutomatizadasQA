import { Selector } from 'testcafe';
import { abrirMaestros, cerrarPestana, cerrarSesion, eliminarRegistroSiExiste, ingresarAplicacion, ingresarAplicacionMiHappgi } from '../../../../../../Funciones/HelpersHappgi.js';
import { testHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';


const CODIGO = 'miClase123';
const DESCRIPCION = 'MiDescripcionClase';
const NUEVA_DESCRIPCION = 'MiNuevaDescripciónClase';

async function ejecutarPruebaClasesHappgi(t, config, ingresar) {
    await ingresar(t, config);
    await abrirMaestros(t, 'CLASES');
    await eliminarRegistroSiExiste(t, '#gridClases', CODIGO);
    await t
        .click('#gridClases .dx-icon.dx-icon-add')
        .typeText(Selector('#txtStrIdClase .dx-texteditor-input'), CODIGO)
        .click('#txtClase_Descripcion .dx-texteditor-input')
        .typeText('#txtClase_Descripcion .dx-texteditor-input', DESCRIPCION)
        .click(Selector('#txtClases_IntTipo .dx-lookup-field'))
        .click(Selector('[data-bind="dxControlsDescendantBindings: true"] div').withText('2 - Productos').nth(8))
        .click(Selector('#BtnActualizarClases span').withText('Guardar'))
        .wait(2000)
        .expect(Selector('td').withText(CODIGO).exists).ok('no se encuentra la clase')
        .click(Selector('#gridClases [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1))
        .click(Selector('#txtClase_Descripcion .dx-texteditor-input'))
        .pressKey('ctrl+a')
        .pressKey('backspace')
        .typeText('#txtClase_Descripcion .dx-texteditor-input', NUEVA_DESCRIPCION)
        .click(Selector('#txtClases_StrConcepto .dx-lookup-field'))
        .typeText(Selector('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input'), 'GENERAL')
        .click(Selector('[data-bind="dxControlsDescendantBindings: true"] div').withText('0 - GENERAL').nth(8))
        .click(Selector('#BtnActualizarClases span').withText('Guardar'))
        .wait(2000);
    await eliminarRegistroSiExiste(t, '#gridClases', CODIGO);
    await cerrarPestana(t);
    await cerrarSesion(t);

}

fixture `Prueba Clases - Test Happgi`
    .page(testHappgiPosConfig.pagina);

test('Prueba Clases Happgi CRUD - Test Happgi', async t => {
    await ejecutarPruebaClasesHappgi(t, testHappgiPosConfig, ingresarAplicacion);
});

fixture `Prueba Clases - MiHappgi`
    .page(miHappgiPosConfig.pagina);

test('Prueba Clases Happgi CRUD - MiHappgi', async t => {
    await ejecutarPruebaClasesHappgi(t, miHappgiPosConfig, ingresarAplicacionMiHappgi);
});
