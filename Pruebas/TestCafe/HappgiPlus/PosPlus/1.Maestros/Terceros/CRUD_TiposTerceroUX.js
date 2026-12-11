import { Selector } from 'testcafe';
import { abrirMaestros, cerrarPestana, cerrarSesion, ingresarAplicacion, eliminarRegistroDesdeGrid, ingresarAplicacionMiHappgi } from '../../../../../../Funciones/HelpersHappgi.js';
import { testHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
const CODIGO = 'PruebaCodigoTipoTerc';

async function ejecutarPruebaTipotercerosTesthappgi(t, config, ingresar) {
    await ingresar(t, config)
     //Se ingresa al maestro
        await abrirMaestros(t, 'TIPOS TERCERO')
        //Se valida si está creado el registro y en caso de que si, lo elimina
        .typeText('#gridTiposTerceros .dx-texteditor-input', CODIGO)
        .wait(2000)
        if(await Selector('#gridTiposTerceros td').withText(CODIGO).exists){
    await eliminarRegistroDesdeGrid(t, '#gridTiposTerceros');
        }
        await t
        .click(Selector('#gridTiposTerceros .dx-button-content').nth(1))
    //Se comienza con la inserción de datos para la creación del tercero
        .typeText('#txtIntIdTipoTercerofoco', CODIGO)
        .typeText('#txtTipoTerceros_Descripcion .dx-texteditor-input', 'descTipoTercero')
        .click(Selector('#BtnGuardarTipoTerceros div').withText('Guardar'))
        //El sistema permite guardar un TipoTercero sin precio
    //Se valida que se haya creado el tipo tercero
        .wait(2000)
        .expect(Selector('#gridTiposTerceros td').withText(CODIGO).exists).ok()
    //Se edita el tipo tercero
        .click(Selector('#gridTiposTerceros [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1))
        //Se comienza con la inserción de datos para la actualización del tipo tercero
        .click('#txtTipoTerceros_Descripcion .dx-texteditor-input')
        .pressKey('ctrl+a')
        .pressKey('backspace')
        .typeText('#txtTipoTerceros_Descripcion .dx-texteditor-input', 'NuevaDescripciónTipoTerceros')
        .click('#txtTiposTerceros_IntPrecio .dx-lookup-field')
        .click(Selector('.dx-item-content').withText('Precio 1'))
        .click(Selector('#BtnGuardarTipoTerceros span').withText('Guardar'))
    //Se elimina el Tipo Tercero
        .wait(2000);
    await eliminarRegistroDesdeGrid(t, '#gridTiposTerceros');
    await cerrarPestana(t);
    await cerrarSesion(t);

}

fixture `Prueba - Test Happgi`
    .page(testHappgiPosConfig.pagina);

test('Prueba CRUD TipoTerceros TestHappgi - Test Happgi', async t => {
    await ejecutarPruebaTipotercerosTesthappgi(t, testHappgiPosConfig, ingresarAplicacion);
});

fixture `Prueba - MiHappgi`
    .page(miHappgiPosConfig.pagina);

test('Prueba CRUD TipoTerceros TestHappgi - MiHappgi', async t => {
    await ejecutarPruebaTipotercerosTesthappgi(t, miHappgiPosConfig, ingresarAplicacionMiHappgi);
});
