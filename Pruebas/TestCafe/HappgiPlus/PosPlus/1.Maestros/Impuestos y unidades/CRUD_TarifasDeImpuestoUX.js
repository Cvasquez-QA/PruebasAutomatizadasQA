import { Selector } from 'testcafe';
import { abrirMaestros, cerrarPestana, cerrarSesion, eliminarRegistroSiExiste, ingresarAplicacion, eliminarRegistroDesdeGrid, ingresarAplicacionMiHappgi } from '../../../../../../Funciones/HelpersHappgi.js';
import { testHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
const CODIGO = 'micodigo123';

async function ejecutarPruebaTarifaDeImpuestoTesthappgi(t, config, ingresar) {
    await ingresar(t, config);
    await abrirMaestros(t, 'TARIFAS IMPUESTO');
    await eliminarRegistroSiExiste(t, '#gridTarifasImpto1', CODIGO)
        await t
        .click('#gridTarifasImpto1 .dx-icon.dx-icon-add')
        .typeText('#txtIntIdCodigo', CODIGO)
        .typeText('#txtTarifaImpto1_Descripcion .dx-texteditor-input', 'midectaridaimpuyesto')
        .typeText('#txtTarifaImpto1_Porcentaje .dx-texteditor-input', '333')
        //El sistema permite guardar una tarifa de impuesto con un porcentaje mayor a 100
        .click(Selector('#BtnGuardarTarifaImpto1 span').withText('Guardar'))
    //Se valida la creación
        .wait(4000)
        .expect(Selector('#gridTarifasImpto1 td').withText(CODIGO).exists).ok()
    //Se edita
        .click(Selector('#gridTarifasImpto1 [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1))
        .click('#txtTarifaImpto1_Descripcion .dx-texteditor-input')
        .pressKey('ctrl+a')
        .pressKey('backspace')
        .typeText('#txtTarifaImpto1_Descripcion .dx-texteditor-input', 'minuevadesc')
        .click('#txtTarifaImpto1_Porcentaje .dx-texteditor-input')
        .pressKey('ctrl+a')
        .pressKey('backspace')
        .typeText('#txtTarifaImpto1_Porcentaje .dx-texteditor-input', '12,2')
        .click(Selector('#BtnGuardarTarifaImpto1 span').withText('Guardar'))
        .wait(4000)
    //Se elimina la tarifa de impuesto
        ;
    await eliminarRegistroDesdeGrid(t, '#gridTarifasImpto1');
    await cerrarPestana(t);
    await cerrarSesion(t);

}

fixture `Prueba - Test Happgi`
    .page(testHappgiPosConfig.pagina);

test('Prueba Tarifa de Impuesto testhappgi - Test Happgi', async t => {
    await ejecutarPruebaTarifaDeImpuestoTesthappgi(t, testHappgiPosConfig, ingresarAplicacion);
});

fixture `Prueba - MiHappgi`
    .page(miHappgiPosConfig.pagina);

test('Prueba Tarifa de Impuesto testhappgi - MiHappgi', async t => {
    await ejecutarPruebaTarifaDeImpuestoTesthappgi(t, miHappgiPosConfig, ingresarAplicacionMiHappgi);
});
