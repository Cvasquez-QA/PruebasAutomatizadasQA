import { Selector } from 'testcafe';
import { abrirMaestros, cerrarPestana, cerrarSesion, eliminarRegistroSiExiste, ingresarAplicacion, eliminarRegistroDesdeGrid, ingresarAplicacionMiHappgi } from '../../../../../../Funciones/HelpersHappgi.js';
import { testHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
const CODIGO = '1234567';

async function ejecutarPruebaTarifaAutRetenciN(t, config, ingresar) {
    await ingresar(t, config);
    await abrirMaestros(t, 'TARIFAS AUT. RETENCIÓN');
    await eliminarRegistroSiExiste(t, '#gridTarifasCree', CODIGO)
        await t
        .click('#gridTarifasCree .dx-icon.dx-icon-add')
        .typeText('#txtTarifaCree_Idfoco', CODIGO)
        .typeText('#txtTarifaCree_Descripcion .dx-texteditor-input', 'MIDESC123')
        .typeText('#txtTarifaCree_PorTar .dx-texteditor-input', '87500')
        //El sistema permite guardar una Tarifa CREE con un porcentaje mayor a 100 PERO este lo redondea
        .click(Selector('#BtnGuardarTarifaCree span').withText('Guardar'))
    //Se valida la creación
        .wait(4000)
        .expect(Selector('#gridTarifasCree td').withText(CODIGO).exists).ok()
    //Se edita
        .click(Selector('#gridTarifasCree [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1))
        .click('#txtTarifaCree_Descripcion .dx-texteditor-input')
        .pressKey('ctrl+a')
        .pressKey('backspace')
        .typeText('#txtTarifaCree_Descripcion .dx-texteditor-input', 'MINUEVADESC')
        .click('#txtTarifaCree_PorTar .dx-texteditor-input')
        .pressKey('ctrl+a')
        .pressKey('backspace')
        .typeText('#txtTarifaCree_PorTar .dx-texteditor-input', '10278')
        .click(Selector('#BtnGuardarTarifaCree span').withText('Guardar'))
    //Se celiminar
        .wait(2000);
    await eliminarRegistroDesdeGrid(t, '#gridTarifasCree');
    await cerrarPestana(t);
    await cerrarSesion(t);

}

fixture `Prueba - Test Happgi`
    .page(testHappgiPosConfig.pagina);

test('Prueba Tarifa AUT. RETENCIÓN testhappgi - Test Happgi', async t => {
    await ejecutarPruebaTarifaAutRetenciN(t, testHappgiPosConfig, ingresarAplicacion);
});

fixture `Prueba - MiHappgi`
    .page(miHappgiPosConfig.pagina);

test('Prueba Tarifa AUT. RETENCIÓN testhappgi - MiHappgi', async t => {
    await ejecutarPruebaTarifaAutRetenciN(t, miHappgiPosConfig, ingresarAplicacionMiHappgi);
});
