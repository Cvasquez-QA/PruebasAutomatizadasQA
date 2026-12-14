import { Selector } from 'testcafe';
import { cerrarPestana, cerrarSesion, ingresarAplicacion, abrirHerramientas, ingresarAplicacionMiHappgi } from '../../../../../../../Funciones/HelpersHappgi.js';
import { testHappgiLiteContableConfig } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiContableConfig } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js';

async function ejecutarPruebaParMetrosMensajes(t, config, ingresar) {
    await ingresar(t, config);
    await abrirHerramientas(t, 'PARÁMETROS');
    await t
        .wait(3000)
        .click('#tabs_parametros_Mensajes')
        .click(Selector('#BtnEditar span').withText('Editar'))
        .click('#ParametrosGeneralesCorreos .dx-icon.dx-icon-edit-button-addrow')
        .click(Selector('#ParametrosGeneralesCorreos .dx-dropdowneditor-icon').nth(1))
        .wait(2000)
        .click(Selector('div').withText('Administrativo').nth(24))
        .typeText(Selector('#ParametrosGeneralesCorreos .dx-texteditor-input').nth(6), 'CorreoRemitente')
        .typeText(Selector('#ParametrosGeneralesCorreos .dx-texteditor-input').nth(7), 'NombreRemitente')
        .typeText(Selector('#ParametrosGeneralesCorreos .dx-texteditor-input').nth(8), '123')
        .typeText(Selector('#ParametrosGeneralesCorreos .dx-texteditor-input').nth(9), 'mail')
        .click('#ParametrosGeneralesCorreos .dx-link.dx-link-save.dx-icon-save.dx-link-icon')
        .wait(2000)
    //Se edita  
        .click(Selector('#ParametrosGeneralesCorreos .dx-dropdowneditor-icon'))
        .click(Selector('div').withText('Administrativo').nth(27))
        .click(Selector('#ParametrosGeneralesCorreos .dx-link.dx-link-edit.dx-icon-edit.dx-link-icon'))
        .click(Selector('#ParametrosGeneralesCorreos .dx-texteditor-input').nth(6))
        .pressKey('ctrl+a')
        .pressKey('backspace')
        .typeText(Selector('#ParametrosGeneralesCorreos .dx-texteditor-input').nth(6), 'NuevoCorreoRemitente')
        .click(Selector('#ParametrosGeneralesCorreos .dx-texteditor-input').nth(7))
        .pressKey('ctrl+a')
        .pressKey('backspace')
        .typeText(Selector('#ParametrosGeneralesCorreos .dx-texteditor-input').nth(7), 'NuevoNombreRemitente')
        .click(Selector('#ParametrosGeneralesCorreos .dx-texteditor-input').nth(8))
        .pressKey('ctrl+a')
        .pressKey('backspace')
        .typeText(Selector('#ParametrosGeneralesCorreos .dx-texteditor-input').nth(8), 'NuevaCuenta')
        .click(Selector('#ParametrosGeneralesCorreos .dx-texteditor-input').nth(9))
        .pressKey('ctrl+a')
        .pressKey('backspace')
        .typeText(Selector('#ParametrosGeneralesCorreos .dx-texteditor-input').nth(9), 'NuevoEmailccco')
        .click('#ParametrosGeneralesCorreos .dx-link.dx-link-save.dx-icon-save.dx-link-icon')
        .wait(2000)
    //Se elimina
        .click('#ParametrosGeneralesCorreos .dx-link.dx-link-delete.dx-icon-trash.dx-link-icon')
        .click(Selector('div').withText('Sí').nth(9));
    await cerrarPestana(t);
    await cerrarSesion(t);

}

fixture `Prueba - Test HappgiLite`
    .page(testHappgiLiteContableConfig.pagina);

test('Prueba Parámetros - Mensajes - Test HappgiLite', async t => {
    await ejecutarPruebaParMetrosMensajes(t, testHappgiLiteContableConfig, ingresarAplicacion);
});

fixture `Prueba - MiHappgi`
    .page(miHappgiContableConfig.pagina);

test('Prueba Parámetros - Mensajes - MiHappgi', async t => {
    await ejecutarPruebaParMetrosMensajes(t, miHappgiContableConfig, ingresarAplicacionMiHappgi);
});
