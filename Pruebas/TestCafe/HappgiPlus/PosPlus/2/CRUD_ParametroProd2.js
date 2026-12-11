import { Selector } from 'testcafe';
import { abrirMaestros, cerrarPestana, cerrarSesion, eliminarRegistroSiExiste, ingresarAplicacion, eliminarRegistroDesdeGrid, ingresarAplicacionMiHappgi } from '../../../../../Funciones/HelpersHappgi.js';
import { testHappgiPosConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';
const CODIGO = 'pruebaCodigoModo';

async function ejecutarPruebaProdparametro2(t, config, ingresar) {
    await ingresar(t, config);
        await abrirMaestros(t, 'PARAMETROPROD2')
        //Se valida si está creado el registro y en caso de que si, lo elimina
        await eliminarRegistroSiExiste(t, '#gridProdParametro2', CODIGO)
        await t    
        .click('#gridProdParametro2 .dx-icon.dx-icon-add')
        .typeText('#txtStrIdPParametro2', CODIGO)
        .typeText('#txtProdParametro2_Descripcion .dx-texteditor-input', 'descModo')
        .click(Selector('#BtnGuardarProdParametro2 div').withText('Guardar'))
        //se edita
        .click(Selector('#gridProdParametro2 [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1))
        .click('#txtProdParametro2_Descripcion .dx-texteditor-input')
        .pressKey('ctrl+a')
        .pressKey('backspace')
        .typeText('#txtProdParametro2_Descripcion .dx-texteditor-input', 'nuevaDescModo')
        .click(Selector('#BtnGuardarProdParametro2 div').withText('Guardar'))
        //Se valida la actualizacion
        .wait(2000)
        .expect((Selector('#gridProdParametro2 td').withText('nuevaDescModo')).exists).ok('no se encontro el registro actualizado')
        //Se elimina
        ;
    await eliminarRegistroDesdeGrid(t, '#gridProdParametro2');
    await cerrarPestana(t);
    await cerrarSesion(t);
    await cerrarPestana(t);
    await cerrarSesion(t);

}

fixture `Prueba - Test Happgi`
    .page(testHappgiPosConfig.pagina);

test('Prueba CRUD ProdParametro2 - Test Happgi', async t => {
    await ejecutarPruebaProdparametro2(t, testHappgiPosConfig, ingresarAplicacion);
});

fixture `Prueba - MiHappgi`
    .page(miHappgiPosConfig.pagina);

test('Prueba CRUD ProdParametro2 - MiHappgi', async t => {
    await ejecutarPruebaProdparametro2(t, miHappgiPosConfig, ingresarAplicacionMiHappgi);
});
