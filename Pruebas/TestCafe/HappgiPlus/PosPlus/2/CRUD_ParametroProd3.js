import { Selector } from 'testcafe';
import { abrirMaestros, cerrarPestana, cerrarSesion, eliminarRegistroSiExiste, ingresarAplicacion, eliminarRegistroDesdeGrid, ingresarAplicacionMiHappgi } from '../../../../../Funciones/HelpersHappgi.js';
import { testHappgiPosConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';
const CODIGO = 'pruebaCodigoEstacionalidad';

async function ejecutarPruebaParametroprod3(t, config, ingresar) {
    await ingresar(t, config);
        await abrirMaestros(t, 'PARAMETROPROD3')
        //Se valida si está creado el registro y en caso de que si, lo elimina;
    await eliminarRegistroSiExiste(t, '#gridProdParametro3', CODIGO)
        await t
        .click('#gridProdParametro3 .dx-icon.dx-icon-add')
        .wait(2000)
        .typeText('#txtStrIdPParametro3', CODIGO)
        .typeText('#txtProdParametro3_Descripcion .dx-texteditor-input', 'descEstacionalidad')
        .click(Selector('#BtnGuardarProdParametro3 div').withText('Guardar'))
        //se edita
        .click(Selector('#gridProdParametro3 [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1))
        .click('#txtProdParametro3_Descripcion .dx-texteditor-input')
        .pressKey('ctrl+a')
        .pressKey('backspace')
        .typeText('#txtProdParametro3_Descripcion .dx-texteditor-input', 'nuevaDescEstacionalidad')
        .click(Selector('#BtnGuardarProdParametro3 div').withText('Guardar'))
        //Se valida la actualizacion
        .wait(1500)
        .expect((Selector('#gridProdParametro3 td').withText('nuevaDescEstacionalidad')).exists).ok('no se encontro el registro actualizado')
        //Se elimina
        ;
    await eliminarRegistroDesdeGrid(t, '#gridProdParametro3');;
    await cerrarPestana(t);
    await cerrarSesion(t);

}

fixture `Prueba - Test Happgi`
    .page(testHappgiPosConfig.pagina);

test('Prueba CRUD PARAMETROPROD3 - Test Happgi', async t => {
    await ejecutarPruebaParametroprod3(t, testHappgiPosConfig, ingresarAplicacion);
});

fixture `Prueba - MiHappgi`
    .page(miHappgiPosConfig.pagina);

test('Prueba CRUD PARAMETROPROD3 - MiHappgi', async t => {
    await ejecutarPruebaParametroprod3(t, miHappgiPosConfig, ingresarAplicacionMiHappgi);
});
