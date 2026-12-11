import { Selector } from 'testcafe';
import { abrirMaestros, cerrarPestana, cerrarSesion, eliminarRegistroSiExiste, ingresarAplicacion, eliminarRegistroDesdeGrid, ingresarAplicacionMiHappgi } from '../../../../../../Funciones/HelpersHappgi.js';
import { testHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
const CODIGO = 'codUni';

async function ejecutarPruebaUnidadesTesthappgi(t, config, ingresar) {
    await ingresar(t, config);
    await abrirMaestros(t, 'UNIDADES');
    await eliminarRegistroSiExiste(t, '#gridUnidades', CODIGO)
        await t
        .click('#gridUnidades .dx-icon.dx-icon-add')
        .typeText('#txtStrIdUnidad', CODIGO)
        .typeText('#txtUnidad_Descripcion .dx-texteditor-input', 'midescunidad')
        .click(Selector('#txtUnidad_Codigo_DIAN .dx-lookup-field'))
        .click(Selector('div').withText('91 - alimenta').nth(9))
        .click(Selector('#BtnGuardarUnidad span').withText('Guardar'))
    //Se valida la creación
        .wait(4000)
        .expect(Selector('#gridUnidades td').withText(CODIGO).exists).ok()
    //Se edita
        .click(Selector('#gridUnidades [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1))
        .click('#txtUnidad_Descripcion .dx-texteditor-input')
        .pressKey('ctrl+a')
        .pressKey('backspace')
        .typeText('#txtUnidad_Descripcion .dx-texteditor-input', 'minuevadescunidad')
        .click(Selector('#txtUnidad_Codigo_DIAN .dx-lookup-field'))
        .click(Selector('div').withText('A1 - 15 calorías C').nth(9))
        .click(Selector('#BtnGuardarUnidad div').withText('Guardar'))
    //Se elimina
        ;
    await eliminarRegistroDesdeGrid(t, '#gridUnidades');
    await cerrarPestana(t);
    await cerrarSesion(t);

}

fixture `Prueba - Test Happgi`
    .page(testHappgiPosConfig.pagina);

test('Prueba Unidades CRUD testHappgi - Test Happgi', async t => {
    await ejecutarPruebaUnidadesTesthappgi(t, testHappgiPosConfig, ingresarAplicacion);
});

fixture `Prueba - MiHappgi`
    .page(miHappgiPosConfig.pagina);

test('Prueba Unidades CRUD testHappgi - MiHappgi', async t => {
    await ejecutarPruebaUnidadesTesthappgi(t, miHappgiPosConfig, ingresarAplicacionMiHappgi);
});
