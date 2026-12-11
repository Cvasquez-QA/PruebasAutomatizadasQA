import { Selector } from 'testcafe';
import { abrirMaestros, cerrarPestana, cerrarSesion, eliminarRegistroSiExiste, ingresarAplicacion, eliminarRegistroDesdeGrid, ingresarAplicacionMiHappgi } from '../../../../../../Funciones/HelpersHappgi.js';
import { testHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
const CODIGO = '101010';

async function ejecutarPruebaDenominacionesTesthappgi(t, config, ingresar) {
    await ingresar(t, config);
    await abrirMaestros(t, 'DENOMINACIONES');
    await eliminarRegistroSiExiste(t, '#gridDenominaciones', CODIGO)
        await t
        .click('#gridDenominaciones .dx-icon.dx-icon-add')
        .typeText('#txtDenominaciones_StrIdDenominacion .dx-texteditor-input', CODIGO)
        .typeText('#txtDenominaciones_StrDescripcion .dx-texteditor-input', 'pruebadescdenominacion')
        .typeText('#txtDenominaciones_IntValor .dx-texteditor-input', '100000')
        .click(Selector('#BtnGuardarDenominaciones span').withText('Guardar'))
    //Se valida la creación
        .wait(4000)
        .expect(Selector('#gridDenominaciones td').withText(CODIGO).exists).ok()
    //Se edita
        .click(Selector('#gridDenominaciones [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1))
        .click('#txtDenominaciones_StrDescripcion .dx-texteditor-input')
        .pressKey('ctrl+a')
        .pressKey('backspace')
        .typeText('#txtDenominaciones_StrDescripcion .dx-texteditor-input', 'nuevapruebadesc')
        .click(Selector('#BtnGuardarDenominaciones span').withText('Guardar'))
    //Se valida la actualizacion
        .wait(2000)
        .expect(Selector('#gridDenominaciones td').withText('nuevapruebadesc').exists).ok()
    //Se elimina
        ;
    await eliminarRegistroDesdeGrid(t, '#gridDenominaciones');
    await cerrarPestana(t);
    await cerrarSesion(t);

}

fixture `Prueba - Test Happgi`
    .page(testHappgiPosConfig.pagina);

test('Prueba Denominaciones testhappgi - Test Happgi', async t => {
    await ejecutarPruebaDenominacionesTesthappgi(t, testHappgiPosConfig, ingresarAplicacion);
});

fixture `Prueba - MiHappgi`
    .page(miHappgiPosConfig.pagina);

test('Prueba Denominaciones testhappgi - MiHappgi', async t => {
    await ejecutarPruebaDenominacionesTesthappgi(t, miHappgiPosConfig, ingresarAplicacionMiHappgi);
});
