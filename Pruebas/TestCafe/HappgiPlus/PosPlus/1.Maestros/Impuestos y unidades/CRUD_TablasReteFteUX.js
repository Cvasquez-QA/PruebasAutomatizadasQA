import { Selector } from 'testcafe';
import { abrirMaestros, cerrarPestana, cerrarSesion, eliminarRegistroSiExiste, ingresarAplicacion, eliminarRegistroDesdeGrid, ingresarAplicacionMiHappgi } from '../../../../../../Funciones/HelpersHappgi.js';
import { testHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
const CODIGO = 'codReteFte';

async function ejecutarPruebaRteFnteTesthappgi(t, config, ingresar) {
    await ingresar(t, config);
    await abrirMaestros(t, 'TABLAS RETE FTE');
    await eliminarRegistroSiExiste(t, '#gridTarifasRetenciones', CODIGO)
        await t
        .click('#gridTarifasRetenciones .dx-icon.dx-icon-add')
    //Se comienza con la inserción de datos para la creación de la Tabla
        .typeText('#txtIntIdRetencion', CODIGO)
        .click('#txtTarifasRetencion_Descripcion .dx-texteditor-input')
        .typeText('#txtTarifasRetencion_Descripcion .dx-texteditor-input', 'DESCRIPCIONRETEFUENTE')
        .typeText('#txtTarifasRetencion_BaseRteFte .dx-texteditor-input', '5314')
        .typeText('#txtTarifasRetencion_PorcentajeND .dx-texteditor-input', '801')
        .typeText('#txtTarifasRetencion_PorcentajeDecl .dx-texteditor-input', '100')
        .typeText('#txtTarifasRetencion_BaseRteIca .dx-texteditor-input', '896')
        .typeText('#txtTarifasRetencion_Porcentaje .dx-texteditor-input', '5664')
        //El sistema no permite que se guarde un porcentaje mayor a 100, por lo que si se ingresa un valor mayor, el sistema le asigna el 100 por defecto
        .click(Selector('#BtnGuardarTarifasRetencion span').withText('Guardar'))
    //Se valida la creación 
        .wait(4000)
        .expect(Selector('#gridTarifasRetenciones td').withText(CODIGO).exists).ok()
   //Se edita
        .wait(2000)
        .click(Selector('#gridTarifasRetenciones [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1))
         //Se comienza con la inserción de datos para la actualización del Tabla RTE FTE
        .click('#txtTarifasRetencion_Descripcion .dx-texteditor-input')
        .pressKey('ctrl+a')
        .pressKey('backspace')
        .typeText('#txtTarifasRetencion_Descripcion .dx-texteditor-input', 'NuevaDescripciónReteFuente')
        //El sistema no permite el ingreso de información cuando el cursor está a la derecha
        .click(Selector('#txtTarifasRetencion_BaseRteFte .dx-texteditor-input'))
        .pressKey('ctrl+a')
        .pressKey('backspace')
        .typeText('#txtTarifasRetencion_BaseRteFte .dx-texteditor-input', '5000')
        .click(Selector('#txtTarifasRetencion_BaseRteIca .dx-texteditor-input'))
        .pressKey('ctrl+a')
        .pressKey('backspace')
        .typeText('#txtTarifasRetencion_BaseRteIca .dx-texteditor-input', '800069')
        .click(Selector('#txtTarifasRetencion_Porcentaje .dx-texteditor-input'))
        .pressKey('ctrl+a')
        .pressKey('backspace')
        .typeText('#txtTarifasRetencion_Porcentaje .dx-texteditor-input', '8411')
        .click(Selector('#BtnGuardarTarifasRetencion div').withText('Guardar'))
    //Se elimina 
        .wait(2000);
    await eliminarRegistroDesdeGrid(t, '#gridTarifasRetenciones');
    await cerrarPestana(t);
    await cerrarSesion(t);

}

fixture `Prueba - Test Happgi`
    .page(testHappgiPosConfig.pagina);

test('Prueba Rte Fnte CRUD testHappgi - Test Happgi', async t => {
    await ejecutarPruebaRteFnteTesthappgi(t, testHappgiPosConfig, ingresarAplicacion);
});

fixture `Prueba - MiHappgi`
    .page(miHappgiPosConfig.pagina);

test('Prueba Rte Fnte CRUD testHappgi - MiHappgi', async t => {
    await ejecutarPruebaRteFnteTesthappgi(t, miHappgiPosConfig, ingresarAplicacionMiHappgi);
});
