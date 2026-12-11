import { Selector } from 'testcafe';
import { abrirMaestros, cerrarPestana, cerrarSesion, eliminarRegistroSiExiste, ingresarAplicacion, ingresarAplicacionMiHappgi } from '../../../../../../Funciones/HelpersHappgi.js';
import { testHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';


const CODIGO = '81';
const FESTIVOS = '4';

async function ejecutarPruebaCalendarioHappgi(t, config, ingresar) {
    await ingresar(t, config);
    await abrirMaestros(t, 'CALENDARIO');
    await eliminarRegistroSiExiste(t, '#gridCalendario', CODIGO, 1);
    await t
        .click('#gridCalendario .dx-icon.dx-icon-add')
        .typeText('#txtIdCalendario', CODIGO)
        .wait(2000)
        .click('#txtCalendario_FechaInicial .dx-texteditor-input')
        .pressKey('2')
        .pressKey('0')
        .pressKey('2')
        .pressKey('6')
        .pressKey('0')
        .pressKey('2')
        .pressKey('0')
        .pressKey('3')
        .doubleClick('#txtCalendario_FechaFinal .dx-texteditor-input')
        .pressKey('2')
        .pressKey('0')
        .pressKey('2')
        .pressKey('6')
        .pressKey('0')
        .pressKey('2')
        .pressKey('0')
        .pressKey('3')
        .click(Selector('#BtnGuardarCalendario div').withText('Guardar'))
        .wait(2000)
        .click(Selector('#BtnGuardarCalendario div').withText('Guardar'))
        .wait(4000)
        .expect(Selector('#gridCalendario td').withText(CODIGO).exists).ok()
        .click(Selector('#gridCalendario [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1))
        .typeText('#txtCalendario_Festivos .dx-texteditor-input', FESTIVOS)
        .click(Selector('#BtnGuardarCalendario div').withText('Guardar'))
        .wait(4000);
    await eliminarRegistroSiExiste(t, '#gridCalendario', CODIGO, 1);
    await cerrarPestana(t);
    await cerrarSesion(t);

}

fixture `Prueba Calendario - Test Happgi`
    .page(testHappgiPosConfig.pagina);

test('Prueba Calendario Happgi CRUD - Test Happgi', async t => {
    await ejecutarPruebaCalendarioHappgi(t, testHappgiPosConfig, ingresarAplicacion);
});

fixture `Prueba Calendario - MiHappgi`
    .page(miHappgiPosConfig.pagina);

test('Prueba Calendario Happgi CRUD - MiHappgi', async t => {
    await ejecutarPruebaCalendarioHappgi(t, miHappgiPosConfig, ingresarAplicacionMiHappgi);
});
