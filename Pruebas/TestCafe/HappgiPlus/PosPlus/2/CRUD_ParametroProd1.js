import { Selector } from 'testcafe';
import { abrirMaestros, cerrarPestana, cerrarSesion, eliminarRegistroSiExiste, ingresarAplicacion, eliminarRegistroDesdeGrid, ingresarAplicacionMiHappgi } from '../../../../../Funciones/HelpersHappgi.js';
import { testHappgiPosConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';
const CODIGO = 'pruebaCodigoEdicion';

async function ejecutarPruebaParametrop1Testerp(t, config, ingresar) {
    await ingresar(t, config)
     //Se ingresa al maestro de edicion
        await abrirMaestros(t, 'PARAMETROP1')
        //Se valida si está creado el registro y en caso de que si, lo elimina;
    await eliminarRegistroSiExiste(t, '#gridProdParametro1', CODIGO)
        await t
        .click('#gridProdParametro1 .dx-icon.dx-icon-add')
        .typeText('#txtStrIdPParametro1', CODIGO)
        .typeText('#txtProdParametro1_Descripcion .dx-texteditor-input', 'descEdicion')
        .click(Selector('#BtnGuardarProdParametro1 div').withText('Guardar'))
        //se edita
        .click(Selector('#gridProdParametro1 [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1))
        .click('#ProdParametro1_StrDescripcion')
        .pressKey('ctrl+a')
        .pressKey('backspace')
        .typeText('#ProdParametro1_StrDescripcion', 'nuevaDescEdicion')
        .click(Selector('#BtnGuardarProdParametro1 div').withText('Guardar'))
        //Se valida la actualizacion
        .wait(2000)
        .expect((Selector('#gridProdParametro1 td').withText('nuevaDescEdicion')).exists).ok('no se encontro el registro actualizado')
        //Se elimina
        ;
    await eliminarRegistroDesdeGrid(t, '#gridProdParametro1');;
    await cerrarPestana(t);
    await cerrarSesion(t);

}

fixture `Prueba - Test Happgi`
    .page(testHappgiPosConfig.pagina);

test('Prueba CRUD ParametroP1 testErp - Test Happgi', async t => {
    await ejecutarPruebaParametrop1Testerp(t, testHappgiPosConfig, ingresarAplicacion);
});

fixture `Prueba - MiHappgi`
    .page(miHappgiPosConfig.pagina);

test('Prueba CRUD ParametroP1 testErp - MiHappgi', async t => {
    await ejecutarPruebaParametrop1Testerp(t, miHappgiPosConfig, ingresarAplicacionMiHappgi);
});
