import { Selector } from 'testcafe';
import { abrirMaestros, cerrarPestana, cerrarSesion, eliminarRegistroSiExiste, ingresarAplicacion, eliminarRegistroDesdeGrid, ingresarAplicacionMiHappgi } from '../../../../../../Funciones/HelpersHappgi.js';
import { testHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
const CODIGO = 'MiCodigoTarifaIva123';

async function ejecutarPruebaTarifasDeIvaTesthappgi(t, config, ingresar) {
    await ingresar(t, config);
    await abrirMaestros(t, 'TARIFAS IVA');
    await eliminarRegistroSiExiste(t, '#gridTarifasIva', CODIGO)
        await t
        .click(Selector('#gridTarifasIva .dx-button-content').nth(1))
    //Se comienza con la inserción de datos para la creación de la tarifa
        .typeText('#txtIntIdIva', CODIGO)
         .typeText('#txtTarifaIva_Descripcion .dx-texteditor-input', 'MiDescTarifaIva123')
        .typeText('#txtTarifaIva_Porcentaje .dx-texteditor-input', '40')
        .typeText('#txtTarifaIva_Porcentaje2 .dx-texteditor-input', '1')
        .click(Selector('#BtnGuardarTarifaIva div').withText('Guardar'))
    //Se valida la creación 
        .wait(4000)
        .expect(Selector('#gridTarifasIva td').withText(CODIGO).exists).ok()
   //Se edita
        .click(Selector('#gridTarifasIva [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1))
         //Se comienza con la inserción de datos para la actualización del Tarifa Iva
        .click('#txtTarifaIva_Descripcion .dx-texteditor-input')
        .pressKey('ctrl+a')
        .pressKey('backspace')
        .typeText('#txtTarifaIva_Descripcion .dx-texteditor-input', 'minuevadescripcion')
        .click('#txtTarifaIva_Porcentaje2 .dx-texteditor-input')
        .pressKey('ctrl+a')
        .pressKey('backspace')
        .typeText('#txtTarifaIva_Porcentaje2 .dx-texteditor-input', '7.8')
        .click('#BtnGuardarTarifaIva .dx-icon.dx-icon-save')
        .wait(4000)
    //Se elimina la tarifa
        ;
    await eliminarRegistroDesdeGrid(t, '#gridTarifasIva');
    await cerrarPestana(t);
    await cerrarSesion(t);

}

fixture `Prueba - Test Happgi`
    .page(testHappgiPosConfig.pagina);

test('Prueba Tarifas de IVA CRUD testhappgi - Test Happgi', async t => {
    await ejecutarPruebaTarifasDeIvaTesthappgi(t, testHappgiPosConfig, ingresarAplicacion);
});

fixture `Prueba - MiHappgi`
    .page(miHappgiPosConfig.pagina);

test('Prueba Tarifas de IVA CRUD testhappgi - MiHappgi', async t => {
    await ejecutarPruebaTarifasDeIvaTesthappgi(t, miHappgiPosConfig, ingresarAplicacionMiHappgi);
});
