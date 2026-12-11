import { Selector } from 'testcafe';
import { cerrarPestana, cerrarSesion, ingresarAplicacion, abrirHerramientas, ingresarAplicacionMiHappgi } from '../../../../../../../Funciones/HelpersHappgi.js';
import { testHappgiPosConfig } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js';

async function ejecutarPruebaParametrosDefecto(t, config, ingresar) {
   await ingresar(t, config);
        await abrirHerramientas(t, 'PARÁMETROS');
        await t
        .wait(3000)
        .click('#tabs_parametros_Defecto')    
        .click(Selector('#BtnEditar span').withText('Editar'))
        .wait(2000)
        .click(Selector('#txt_lista_PG_TipoTercero .dx-lookup-field'))
        .typeText(Selector('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input'),'GENERAL')
        .wait(3000)
        .click(Selector('[data-bind="dxControlsDescendantBindings: true"] div').withText('0 - GENERAL').nth(8))
        .click(Selector('#txt_lista_PG_TipoIdDefecto .dx-lookup-field'))
        .click(Selector('div').withText('CC - Cedula de Ciudadania').nth(9))
        .click('#PG_TelefonoDef .dx-texteditor-input')
        .pressKey('ctrl+a')
        .pressKey('backspace')
        .typeText('#PG_TelefonoDef .dx-texteditor-input', '123456')
        .click('#TxtParametrosGenerales_IntTerTelefonoDef .dx-checkbox-icon')
        .click('#PG_DireccionDef .dx-texteditor-input')
        .pressKey('ctrl+a')
        .pressKey('backspace')
        .typeText('#PG_DireccionDef .dx-texteditor-input', 'cra5123565')
        .click('#TxtParametrosGenerales_IntTerDireccionDef .dx-checkbox-icon')
        .click(Selector('#txt_lista_PG_CodPostalDIANDef .dx-lookup-field'))
        .click(Selector('[data-bind="dxControlsDescendantBindings: true"] div').withText('050005 - 050005').nth(8))
        .click('#TxtParametrosGenerales_IntTerCodPostalDef .dx-checkbox-icon')
        .doubleClick('#txtPG_EmailFE .dx-texteditor-input')
        .pressKey('ctrl+a')
        .pressKey('backspace')
        .typeText('#txtPG_EmailFE .dx-texteditor-input', 'miemail')
        .click('#TxtParametrosGenerales_IntTerMailDef .dx-checkbox-icon')
        .click(Selector('#txt_lista_PG_Vendedor .dx-lookup-field'))
        .typeText(Selector('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input'),'45')
        .wait(3000)
        .click(Selector('[data-bind="dxControlsDescendantBindings: true"] div').withText('45 - HGI SAS').nth(8))
        .click(Selector('#txt_lista_PG_Ciudad .dx-lookup-field'))
        .typeText(Selector('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input'),'MEDELL')
        .wait(3000)
        .click(Selector('[data-bind="dxControlsDescendantBindings: true"] div').withText('01 - MEDELLIN').nth(8))
        .click(Selector('#txt_lista_PG_Sector .dx-lookup-field'))
        .typeText(Selector('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input'),'INDUSTR')
        .wait(3000)
        .click(Selector('[data-bind="dxControlsDescendantBindings: true"] div').withText('01 - INDUSTRIAL').nth(8))
        .click(Selector('#txt_lista_PG_Barrio .dx-lookup-field'))
        .typeText(Selector('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input'),'GENERAL')
        .wait(3000)
        .click(Selector('[data-bind="dxControlsDescendantBindings: true"] div').withText('0 - GENERAL').nth(8))
        .click(Selector('#txt_lista_PG_Entidad .dx-lookup-field'))
        .typeText(Selector('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input'),'02')
        .wait(3000)
        .click(Selector('[data-bind="dxControlsDescendantBindings: true"] div').withText('02 - BANCOLOMBIA').nth(8))
        .click(Selector('#txt_lista_PG_Sucursal .dx-lookup-field'))
        .typeText(Selector('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input'),'MEDELLIN')
        .wait(3000)
        .click(Selector('[data-bind="dxControlsDescendantBindings: true"] div').withText('01 - MEDELLIN').nth(8))
        .click(Selector('#txt_lista_PG_CCosto .dx-lookup-field'))
        .click(Selector('[data-bind="dxControlsDescendantBindings: true"] div').withText('01 - ADMINISTRACION').nth(8))
        .click(Selector('#txt_lista_PG_SubCCosto .dx-lookup-field'))
        .click(Selector('[data-bind="dxControlsDescendantBindings: true"] div').withText('01 - MEDELLIN').nth(8))
        .click(Selector('#txt_lista_PG_Linea .dx-lookup-field'))
        .typeText(Selector('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input'),'01')
        .wait(3000)
        .click(Selector('[data-bind="dxControlsDescendantBindings: true"] div').withText('01 - ON PREMISE').nth(8))
        .click(Selector('#txt_lista_PG_Grupo .dx-lookup-field'))
        .click(Selector('[data-bind="dxControlsDescendantBindings: true"] div').withText('01 - ADMINISTRATIVO').nth(8))
        .click(Selector('#txt_lista_PG_Unidad .dx-lookup-field'))
        .click(Selector('[data-bind="dxControlsDescendantBindings: true"] div').withText('Und - Unidad').nth(8))
        .click(Selector('#txtPG_TarifaIva .dx-lookup-field'))
        .click(Selector('[data-bind="dxControlsDescendantBindings: true"] div').withText('16 - 19 %').nth(8))
        .click(Selector('#txtPG_FormasDePagoDef .dx-lookup-field'))
        .click(Selector('div').withText('2 - Transferencia').nth(9))
        .click(Selector('#BtnGuardar div').withText('Guardar'))
        .click(Selector('button').withText('Aceptar'))
        .wait(2000)
    await cerrarPestana(t);
    await abrirHerramientas(t, 'PARÁMETROS');
    await t
        .click('#tabs_parametros_Defecto')    
        .click(Selector('#BtnEditar span').withText('Editar'))
        .wait(2000)
        .expect(Selector('#txt_lista_PG_TipoTercero .dx-lookup-field').innerText).eql('GENERAL','El sistema no guardó los cambios')
        .expect(Selector('#txt_lista_PG_TipoIdDefecto .dx-lookup-field').innerText).eql('CC - Cedula de Ciudadania','El sistema no guardó los cambios')
        .expect(Selector('#PG_TelefonoDef .dx-texteditor-input').value).eql('123456','El sistema no guardó los cambios')
        .expect(Selector('#PG_DireccionDef .dx-texteditor-input').value).eql('cra5123565','El sistema no guardó los cambios')
        .expect(Selector('#txt_lista_PG_CodPostalDIANDef .dx-lookup-field').innerText).eql('050005','El sistema no guardó los cambios')
        .expect(Selector('#txtPG_EmailFE .dx-texteditor-input').value).eql('miemail','El sistema no guardó los cambios')
        .expect(Selector('#txt_lista_PG_Vendedor .dx-lookup-field').innerText).eql('HGI SAS','El sistema no guardó los cambios')
        .expect((Selector('#txt_lista_PG_Ciudad .dx-lookup-field')).innerText).eql('MEDELLIN','El sistema no guardó los cambios')
        .expect((Selector('#txt_lista_PG_Sector .dx-lookup-field')).innerText).eql('INDUSTRIAL','El sistema no guardó los cambios')
        .expect((Selector('#txt_lista_PG_Barrio .dx-lookup-field')).innerText).eql('GENERAL','El sistema no guardó los cambios')
        .expect((Selector('#txt_lista_PG_Entidad .dx-lookup-field')).innerText).eql('BANCOLOMBIA','El sistema no guardó los cambios')
        .expect((Selector('#txt_lista_PG_Sucursal .dx-lookup-field')).innerText).eql('MEDELLIN','El sistema no guardó los cambios')
        .expect((Selector('#txt_lista_PG_CCosto .dx-lookup-field')).innerText).eql('ADMINISTRACION','El sistema no guardó los cambios')
        .expect((Selector('#txt_lista_PG_SubCCosto .dx-lookup-field')).innerText).eql('MEDELLIN','El sistema no guardó los cambios')
        .expect((Selector('#txt_lista_PG_Linea .dx-lookup-field')).innerText).eql('ON PREMISE','El sistema no guardó los cambios')
        .expect((Selector('#txt_lista_PG_Grupo .dx-lookup-field')).innerText).eql('ADMINISTRATIVO','El sistema no guardó los cambios')
        .expect((Selector('#txt_lista_PG_Unidad .dx-lookup-field')).innerText).eql('Unidad','El sistema no guardó los cambios')
        .expect((Selector('#txtPG_TarifaIva .dx-lookup-field')).innerText).eql('19 %','El sistema no guardó los cambios')
        .expect((Selector('#txtPG_FormasDePagoDef .dx-lookup-field')).innerText).eql('Transferencia','El sistema no guardó los cambios')
        .click(Selector('#BtnGuardar div').withText('Guardar'))
        .click(Selector('button').withText('Aceptar'))
        .wait(2000)
        .click(Selector('#TabsMenu .dx-icon.dx-icon-close'))
        
//'Restaurar Parametros - Defecto'    await cerrarPestana(t);
    await cerrarSesion(t);

}

fixture `Prueba - Test Happgi`
    .page(testHappgiPosConfig.pagina);

test('Prueba Parametros - Defecto - Test Happgi', async t => {
    await ejecutarPruebaParametrosDefecto(t, testHappgiPosConfig, ingresarAplicacion);
});

fixture `Prueba - MiHappgi`
    .page(miHappgiPosConfig.pagina);

test('Prueba Parametros - Defecto - MiHappgi', async t => {
    await ejecutarPruebaParametrosDefecto(t, miHappgiPosConfig, ingresarAplicacionMiHappgi);
});
