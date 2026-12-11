import { Selector } from 'testcafe';
import { abrirMaestros, cerrarPestana, cerrarSesion, eliminarRegistroSiExiste, ingresarAplicacion, eliminarRegistroDesdeGrid, ingresarAplicacionMiHappgi } from '../../../../../../Funciones/HelpersHappgi.js';
import { testHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
const CODIGO = 'MiZona123';

async function ejecutarPruebaZonasTesterp(t, config, ingresar) {
    await ingresar(t, config);
    await abrirMaestros(t, 'ZONAS');
    await eliminarRegistroSiExiste(t, '#gridZonas', CODIGO)
        await t
        .click(Selector('#gridZonas .dx-button-content').nth(1))
    //Se comienza con la inserción de datos para la creación
        .typeText('#txtZona_Codigofocus', CODIGO)
        .typeText('#txtZona_Descripcion .dx-texteditor-input', 'DescripcionMiZona')
        .click(Selector('#BtnActualizarZona div').withText('Guardar'))
    //Se valida su creación
        .wait(4000)
        .expect(Selector('#gridZonas td').withText(CODIGO).exists).ok()
    //Se edita
        .click(Selector('#gridZonas [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1))
        //Se comienza con la inserción de datos para la actualización de la zona
        .click('#txtZona_Descripcion .dx-texteditor-input')
        .pressKey('ctrl+a')
        .pressKey('backspace')        
        .typeText('#txtZona_Descripcion .dx-texteditor-input', 'NuevaDescripcionZona')
        .click('#BtnActualizarZona .dx-icon.dx-icon-save')
    //Se elimina
        .wait(3000);
    await eliminarRegistroDesdeGrid(t, '#gridZonas');
    await cerrarPestana(t);
    await cerrarSesion(t);

}

fixture `Prueba - Test Happgi`
    .page(testHappgiPosConfig.pagina);

test('Prueba Zonas testErp CRUD - Test Happgi', async t => {
    await ejecutarPruebaZonasTesterp(t, testHappgiPosConfig, ingresarAplicacion);
});

fixture `Prueba - MiHappgi`
    .page(miHappgiPosConfig.pagina);

test('Prueba Zonas testErp CRUD - MiHappgi', async t => {
    await ejecutarPruebaZonasTesterp(t, miHappgiPosConfig, ingresarAplicacionMiHappgi);
});
