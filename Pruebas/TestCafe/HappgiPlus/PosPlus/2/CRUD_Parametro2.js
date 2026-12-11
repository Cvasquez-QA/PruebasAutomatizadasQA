import { Selector } from 'testcafe';
import { abrirMaestros, cerrarPestana, cerrarSesion, ingresarAplicacion, eliminarRegistroDesdeGrid, ingresarAplicacionMiHappgi } from '../../../../../Funciones/HelpersHappgi.js';
import { testHappgiPosConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';
const CODIGO = 'pruebaCodigoParametro2';

async function ejecutarPruebaParametro2Testerp(t, config, ingresar) {
    await ingresar(t, config);
        await abrirMaestros(t, 'PARAMETRO2')
        //Se valida si está creado el registro y en caso de que si, lo elimina
        .typeText('#gridPOSParametro2 .dx-texteditor-input', CODIGO)
        .wait(2000)
        if(await Selector('#gridPOSParametro2 td').withText(CODIGO).exists){
    await eliminarRegistroDesdeGrid(t, '#gridPOSParametro2');
        }
        await t
        .click('#gridPOSParametro2 .dx-icon.dx-icon-add')
        .typeText('#POSParametro2_StrIdParametro', CODIGO)
        .typeText('#txtPOSParametro2_StrDescripcion .dx-texteditor-input', 'descParametro2')
        .click(Selector('#BtnGuardarPOSParametro2 div').withText('Guardar'))
        //.click(Selector('button').withText('Aceptar'))
        .wait(2000)
        //se edita
        .click(Selector('#gridPOSParametro2 [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1))
        .click('#txtPOSParametro2_StrDescripcion')
        .pressKey('ctrl+a')
        .pressKey('backspace')
        .typeText('#txtPOSParametro2_StrDescripcion', 'nuevaDescParametro2')
        .click(Selector('#BtnGuardarPOSParametro2 div').withText('Guardar'))
        //.click(Selector('button').withText('Aceptar'))
        //Se valida la actualizacion
        .expect((Selector('#gridPOSParametro2 td').withText('nuevaDescParametro2')).exists).ok('no se encontro el registro actualizado')
        //Se elimina
        ;
    await eliminarRegistroDesdeGrid(t, '#gridPOSParametro2');;
    await cerrarPestana(t);
    await cerrarSesion(t);

}

fixture `Prueba - Test Happgi`
    .page(testHappgiPosConfig.pagina);

test('Prueba CRUD Parametro2 testErp - Test Happgi', async t => {
    await ejecutarPruebaParametro2Testerp(t, testHappgiPosConfig, ingresarAplicacion);
});

fixture `Prueba - MiHappgi`
    .page(miHappgiPosConfig.pagina);

test('Prueba CRUD Parametro2 testErp - MiHappgi', async t => {
    await ejecutarPruebaParametro2Testerp(t, miHappgiPosConfig, ingresarAplicacionMiHappgi);
});
