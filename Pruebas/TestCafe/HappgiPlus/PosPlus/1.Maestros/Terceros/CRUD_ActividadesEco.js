import { Selector } from 'testcafe';
import { abrirMaestros, cerrarPestana, cerrarSesion, ingresarAplicacion, eliminarRegistroDesdeGrid, ingresarAplicacionMiHappgi } from '../../../../../../Funciones/HelpersHappgi.js';
import { testHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
const CODIGO = 'pruebaCodigoActividadEco';

async function ejecutarPruebaActividadesecoTesthappgi(t, config, ingresar) {
    await ingresar(t, config)
     //Se ingresa al maestro
        await abrirMaestros(t, 'ACTIVIDADES ECO')
        //Se valida si está creado el registro y en caso de que si, lo elimina
        .typeText('#gridActividadesEconomicas .dx-texteditor-input', CODIGO)
        .wait(2000)
        if(await Selector('#gridActividadesEconomicas td').withText(CODIGO).exists){
    await eliminarRegistroDesdeGrid(t, '#gridActividadesEconomicas');
        }
        await t
        .click(Selector('#gridActividadesEconomicas .dx-icon.dx-icon-add'))
    //Se comienza con la inserción de datos para la creación de la activadad economica
        .typeText('#txtStrIdActividadEco', CODIGO)
        .typeText('#txtActividadEconomica_Descripcion', 'descActividadEco')
        .click(Selector('#BtnGuardarActividadEconomica span').withText('Guardar'))
    //Se valida su creación 
        .wait(3000)
        .expect(Selector('#gridActividadesEconomicas td').withText(CODIGO).exists).ok()
    //Se edita el ActividadEco
        .click(Selector('#gridActividadesEconomicas [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1))
        .click('#txtActividadEconomica_Descripcion')
        .pressKey('ctrl+a')
        .pressKey('backspace')
        .typeText('#txtActividadEconomica_Descripcion .dx-texteditor-input', 'nuevaDescActividadEco')
        .click(Selector('#BtnGuardarActividadEconomica span').withText('Guardar'))
    //Se elimina el ActividadEco
        .wait(4000);
    await eliminarRegistroDesdeGrid(t, '#gridActividadesEconomicas');
    await cerrarPestana(t);
    await cerrarSesion(t);

}

fixture `Prueba - Test Happgi`
    .page(testHappgiPosConfig.pagina);

test('Prueba CRUD ActividadesEco TestHappgi - Test Happgi', async t => {
    await ejecutarPruebaActividadesecoTesthappgi(t, testHappgiPosConfig, ingresarAplicacion);
});

fixture `Prueba - MiHappgi`
    .page(miHappgiPosConfig.pagina);

test('Prueba CRUD ActividadesEco TestHappgi - MiHappgi', async t => {
    await ejecutarPruebaActividadesecoTesthappgi(t, miHappgiPosConfig, ingresarAplicacionMiHappgi);
});
