import { Selector } from 'testcafe';
import { miHappgiNominaConfig } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiLiteNominaConfig } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import {
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    cerrarSesion,
    seleccionarOpcion
} from '../../../../../../../Funciones/HelpersHappgi.js';
import {
    ingresarParametros,
    editarParametros
} from '../HelpersNomina.js';

const TIPO_APLICACION = 'Administrativo';
const DATOS_CORREO_INICIALES = {
    remitente: 'CorreoRemitente',
    nombre: 'NombreRemitente',
    cuenta: '123',
    copiaOculta: 'mail'
};
const DATOS_CORREO_EDITADOS = {
    remitente: 'NuevoCorreoRemitente',
    nombre: 'NuevoNombreRemitente',
    cuenta: 'NuevaCuenta',
    copiaOculta: 'NuevoEmailccco'
};
const ejecutarCrudMensajes = async (t, config, ingresar) => {
    await ingresar(t, config);
    await ingresarParametros(t, '#tabs_parametros_Mensajes');
    await editarParametros(t);

    await t
        .click('#ParametrosGeneralesCorreos .dx-icon.dx-icon-edit-button-addrow')
        .click(Selector('#ParametrosGeneralesCorreos .dx-dropdowneditor-icon').nth(1))
        ;
    await seleccionarOpcion(t, TIPO_APLICACION);
    await t
        .typeText(Selector('#ParametrosGeneralesCorreos .dx-texteditor-input').nth(6), DATOS_CORREO_INICIALES.remitente)
        .typeText(Selector('#ParametrosGeneralesCorreos .dx-texteditor-input').nth(7), DATOS_CORREO_INICIALES.nombre)
        .typeText(Selector('#ParametrosGeneralesCorreos .dx-texteditor-input').nth(8), DATOS_CORREO_INICIALES.cuenta)
        .typeText(Selector('#ParametrosGeneralesCorreos .dx-texteditor-input').nth(9), DATOS_CORREO_INICIALES.copiaOculta)
        .click('#ParametrosGeneralesCorreos .dx-link.dx-link-save.dx-icon-save.dx-link-icon')
        .wait(2000)
        .click(Selector('#ParametrosGeneralesCorreos .dx-dropdowneditor-icon'))
        ;
    await seleccionarOpcion(t, TIPO_APLICACION);
    await t
        .expect(Selector('#ParametrosGeneralesCorreos td').withText(DATOS_CORREO_INICIALES.remitente).exists).ok('No se creó el registro de correo')
        .click(Selector('#ParametrosGeneralesCorreos .dx-link.dx-link-edit.dx-icon-edit.dx-link-icon'))
        .click(Selector('#ParametrosGeneralesCorreos .dx-texteditor-input').nth(6))
        .pressKey('ctrl+a')
        .pressKey('backspace')
        .typeText(Selector('#ParametrosGeneralesCorreos .dx-texteditor-input').nth(6), DATOS_CORREO_EDITADOS.remitente)
        .click(Selector('#ParametrosGeneralesCorreos .dx-texteditor-input').nth(7))
        .pressKey('ctrl+a')
        .pressKey('backspace')
        .typeText(Selector('#ParametrosGeneralesCorreos .dx-texteditor-input').nth(7), DATOS_CORREO_EDITADOS.nombre)
        .click(Selector('#ParametrosGeneralesCorreos .dx-texteditor-input').nth(8))
        .pressKey('ctrl+a')
        .pressKey('backspace')
        .typeText(Selector('#ParametrosGeneralesCorreos .dx-texteditor-input').nth(8), DATOS_CORREO_EDITADOS.cuenta)
        .click(Selector('#ParametrosGeneralesCorreos .dx-texteditor-input').nth(9))
        .pressKey('ctrl+a')
        .pressKey('backspace')
        .typeText(Selector('#ParametrosGeneralesCorreos .dx-texteditor-input').nth(9), DATOS_CORREO_EDITADOS.copiaOculta)
        .click('#ParametrosGeneralesCorreos .dx-link.dx-link-save.dx-icon-save.dx-link-icon')
        .wait(2000)
        .click(Selector('#ParametrosGeneralesCorreos .dx-dropdowneditor-icon'))
        ;
    await seleccionarOpcion(t, TIPO_APLICACION);
    await t
        .expect(Selector('#ParametrosGeneralesCorreos td').withText(DATOS_CORREO_EDITADOS.remitente).exists).ok('No se guardó la edición')
        .click('#ParametrosGeneralesCorreos .dx-link.dx-link-delete.dx-icon-trash.dx-link-icon')
        .click(Selector('span').withText('Sí'))
        .wait(2000)
        .click(Selector('#BtnGuardar span').withText('Guardar'))
        .click(Selector('.swal2-actions button').withText('Aceptar'))
        .wait(2000);

    await t.switchToMainWindow();
    await cerrarSesion(t);
};

fixture `Prueba Parametros Mensajes Nomina - Mi Happgi 8893`
    .page(miHappgiNominaConfig.pagina);

test('[Mi Happgi 8893] Parametros Mensajes - CRUD en grid de correos', async t => {
    await ejecutarCrudMensajes(t, miHappgiNominaConfig, ingresarAplicacionMiHappgi);
});

fixture `Prueba Parametros Mensajes Nomina - Test HappgiLite 8901`
    .page(testHappgiLiteNominaConfig.pagina);

test('[Test HappgiLite 8901] Parametros Mensajes - CRUD en grid de correos', async t => {
    await ejecutarCrudMensajes(t, testHappgiLiteNominaConfig, ingresarAplicacion);
});
