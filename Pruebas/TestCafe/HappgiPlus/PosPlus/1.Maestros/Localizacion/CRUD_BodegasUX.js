import { Selector } from 'testcafe';
import { abrirMaestros, cerrarPestana, cerrarSesion, eliminarRegistroSiExiste, ingresarAplicacion, ingresarAplicacionMiHappgi } from '../../../../../../Funciones/HelpersHappgi.js';
import { testHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

async function ejecutarPruebaBodegasHappgi(t, config, ingresar) {
    await ingresar(t, config);
    await abrirMaestros(t, 'BODEGAS');
    await eliminarRegistroSiExiste(t, '#gridBodegas', CODIGO);
    await t
        .click('#gridBodegas .dx-icon.dx-icon-add')
        .typeText('#txtIdBodegafocus', CODIGO)
        .typeText('#txtBodega_Descripcion .dx-texteditor-input', DESCRIPCION)
        .typeText('#txtBodega_Direccion .dx-texteditor-input', 'direcciónmibidega123')
        .typeText('#txtBodega_Telefono .dx-texteditor-input', '1623456as')
        .click('#txtBodega_Responsable .dx-texteditor-input')
        .typeText('#txtBodega_Responsable .dx-texteditor-input', 'nosé')
        .click(Selector('#txtBodega_ListaPrecios .dx-lookup-field'))
        .click(Selector('#txtBodega_Estado .dx-radiobutton-icon').nth(2))
        .click(Selector('#BtnActualizarBodega span').withText('Guardar'))
        .wait(4000)
        .expect(Selector('#gridBodegas td').withText(CODIGO).exists).ok()
        .click(Selector('#gridBodegas [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1))
        .click('#txtBodega_Descripcion .dx-texteditor-input')
        .pressKey('ctrl+a')
        .pressKey('backspace')
        .typeText('#txtBodega_Descripcion .dx-texteditor-input', NUEVA_DESCRIPCION)
        .click('#txtBodega_Responsable .dx-texteditor-input')
        .pressKey('ctrl+a')
        .pressKey('backspace')
        .typeText('#txtBodega_Responsable .dx-texteditor-input', 'nuevoresponsablebodega')
        .click(Selector('#txtBodega_ListaPrecios .dx-lookup-field'))
        .click(Selector('div').withText('1 - Precio 1').nth(9))
        .click('#txtBodega_Estado .dx-radiobutton-icon')
        .click(Selector('#BtnActualizarBodega span').withText('Guardar'))
        .wait(4000);
    await eliminarRegistroSiExiste(t, '#gridBodegas', CODIGO);
    await cerrarPestana(t);
    await cerrarSesion(t);

}

fixture `Prueba Bodegas - Test Happgi`
    .page(testHappgiPosConfig.pagina);

test('Prueba Bodegas Happgi CRUD - Test Happgi', async t => {
    await ejecutarPruebaBodegasHappgi(t, testHappgiPosConfig, ingresarAplicacion);
});

fixture `Prueba Bodegas - MiHappgi`
    .page(miHappgiPosConfig.pagina);

test('Prueba Bodegas Happgi CRUD - MiHappgi', async t => {
    await ejecutarPruebaBodegasHappgi(t, miHappgiPosConfig, ingresarAplicacionMiHappgi);
});
