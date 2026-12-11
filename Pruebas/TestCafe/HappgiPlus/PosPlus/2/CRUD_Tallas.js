import { Selector } from 'testcafe';
import { abrirMaestros, cerrarPestana, cerrarSesion, ingresarAplicacion, eliminarRegistroDesdeGrid, ingresarAplicacionMiHappgi } from '../../../../../Funciones/HelpersHappgi.js';
import { testHappgiPosConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';
const CODIGO = 'pruebaCodigoTalla';

async function ejecutarPruebaTallas(t, config, ingresar) {
    await ingresar(t, config);
        await abrirMaestros(t, 'TALLAS')
        //Se valida si está creado el registro y en caso de que si, lo elimina
        .typeText('#gridTallas .dx-texteditor-input', CODIGO)
        .wait(2000)
        if(await Selector('#gridTallas td').withText(CODIGO).exists){
    await eliminarRegistroDesdeGrid(t, '#gridTallas');
        }
        await t
        //se adiciona
        .click('#gridTallas .dx-icon.dx-icon-add')
        .typeText('#txtTallas_StrIdTalla', CODIGO)
        .typeText('#txtTallas_StrDescripcion .dx-texteditor-input', 'descTalla')
        .typeText('#txtTallas_IntOrden .dx-texteditor-input', '87')
        .click('#BtnGuardarTallas .dx-icon.dx-icon-save')
        //.click(Selector('button').withText('Aceptar'))
        //Se valida la creación
        .expect((Selector('#gridTallas td').withText('87')).exists).ok('no se encontro el registro creado')
        //se edita
        .click(Selector('#gridTallas [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1))
        .click('#txtTallas_StrDescripcion')
        .pressKey('ctrl+a')
        .pressKey('backspace')
        .typeText('#txtTallas_StrDescripcion', 'nuevaDescTalla')
        .click('#txtTallas_IntOrden .dx-texteditor-input')
        .pressKey('ctrl+a')
        .pressKey('backspace')
        .typeText('#txtTallas_IntOrden .dx-texteditor-input', '5')
        .click('#BtnGuardarTallas .dx-icon.dx-icon-save')
        //.click(Selector('button').withText('Aceptar'))
        //Se valida la actualizacion
        .expect((Selector('#gridTallas td').withText('nuevaDescTalla')).exists).ok('no se encontro el registro actualizado')
        //Se elimina
        ;
    await eliminarRegistroDesdeGrid(t, '#gridTallas');;
    await cerrarPestana(t);
    await cerrarSesion(t);

}

fixture `Prueba - Test Happgi`
    .page(testHappgiPosConfig.pagina);

test('Prueba CRUD Tallas - Test Happgi', async t => {
    await ejecutarPruebaTallas(t, testHappgiPosConfig, ingresarAplicacion);
});

fixture `Prueba - MiHappgi`
    .page(miHappgiPosConfig.pagina);

test('Prueba CRUD Tallas - MiHappgi', async t => {
    await ejecutarPruebaTallas(t, miHappgiPosConfig, ingresarAplicacionMiHappgi);
});
