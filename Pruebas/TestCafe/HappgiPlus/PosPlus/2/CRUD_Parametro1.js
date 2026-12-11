import { Selector } from 'testcafe';
import { abrirMaestros, cerrarPestana, cerrarSesion, eliminarRegistroSiExiste, ingresarAplicacion, eliminarRegistroDesdeGrid, ingresarAplicacionMiHappgi } from '../../../../../Funciones/HelpersHappgi.js';
import { testHappgiPosConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

const CODIGO = 'pruebaCodigoParametro1';

async function ejecutarPruebaParametro1Testerp(t, config, ingresar) {
    await ingresar(t, config);
    await abrirMaestros(t, 'PARAMETRO1');
    await eliminarRegistroSiExiste(t, '#gridPOSParametro1', CODIGO);
        await t  
        .wait(2000)
        .click('#gridPOSParametro1 .dx-icon.dx-icon-add')
        .typeText('#POSParametro1_StrIdParametro', CODIGO)
        .typeText('#txtPOSParametro1_StrDescripcion .dx-texteditor-input', 'descParametro1')
        .click(Selector('#BtnGuardarPOSParametro1 div').withText('Guardar'))
        //.click(Selector('button').withText('Aceptar'))
        .wait(2000)
        //se edita
        .click(Selector('#gridPOSParametro1 [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1))
        .click('#txtPOSParametro1_StrDescripcion')
        .pressKey('ctrl+a')
        .pressKey('backspace')
        .typeText('#txtPOSParametro1_StrDescripcion', 'nuevaDescParametro1')
        .click(Selector('#BtnGuardarPOSParametro1 div').withText('Guardar'))
        //.click(Selector('button').withText('Aceptar'))
        .wait(2000)
        //Se valida la actualizacion
        .expect((Selector('#gridPOSParametro1 td').withText('nuevaDescParametro1')).exists).ok('no se encontro el registro actualizado')
        //Se elimina
        ;
    await eliminarRegistroDesdeGrid(t, '#gridPOSParametro1');;
    await cerrarPestana(t);
    await cerrarSesion(t);

}

fixture `Prueba - Test Happgi`
    .page(testHappgiPosConfig.pagina);

test('Prueba CRUD Parametro1 TESTERP - Test Happgi', async t => {
    await ejecutarPruebaParametro1Testerp(t, testHappgiPosConfig, ingresarAplicacion);
});

fixture `Prueba - MiHappgi`
    .page(miHappgiPosConfig.pagina);

test('Prueba CRUD Parametro1 TESTERP - MiHappgi', async t => {
    await ejecutarPruebaParametro1Testerp(t, miHappgiPosConfig, ingresarAplicacionMiHappgi);
});
