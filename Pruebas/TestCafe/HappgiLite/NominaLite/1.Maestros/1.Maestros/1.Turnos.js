import { Selector } from 'testcafe';
import { miHappgiNominaConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiLiteNominaConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import {
    abrirMaestros,
    cerrarSesion,
    eliminarRegistroDesdeGrid,
    eliminarRegistroSiExiste,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    seleccionarOpcion,
} from '../../../../../../Funciones/HelpersHappgi.js';

const CODIGO_TURNO = '886';
const DESCRIPCION_TURNO = 'Prueba Turno';
const HORA_INICIAL = '07:30';
const HORA_FINAL = '17:00';
const HORA_FINAL_EDITADA = '16:00';
const HORAS_BASE = '45';



async function ejecutarPrueba(t, config, ingresar) {
    await ingresar(t, config);
    await abrirMaestros(t, 'TURNOS');
    await eliminarRegistroSiExiste(t, '#gridTurnos', CODIGO_TURNO);
    await t
    .click('#gridTurnos .dx-icon.dx-icon-add')
    .typeText('#txtTurno_Idfoco', CODIGO_TURNO)
    .pressKey('enter')
    .typeText('#txtTurno_Descripcion .dx-texteditor-input', DESCRIPCION_TURNO)
    .click('#txtTurno_HoraInicial .dx-lookup-field')
    .typeText('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input','07')
    .wait(2000)
    ;
    await seleccionarOpcion(t, HORA_INICIAL);
    await t
    .click('#txtTurno_HoraFinal .dx-lookup-field')
    .typeText('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input','17')
    .wait(2000)
    ;
    await seleccionarOpcion(t, HORA_FINAL);
    await t
    .typeText('#txtTurno_HorasBase .dx-texteditor-input', HORAS_BASE)
    //Campos de hgi360
    .expect(Selector('#txtTurno_TrabajaFestivos .dx-checkbox-icon').visible).notOk('Se está mostrando el campo de hgi360')
    .expect(Selector('#txtTurno_CompensaFestivos .dx-checkbox-icon').visible).notOk('Se está mostrando el campo de hgi360')
    .expect(Selector('#txtTurno_BaseFactura .dx-checkbox-icon').visible).notOk('Se está mostrando el campo de hgi360')
    .expect(Selector('#txtTurno_Descanso .dx-checkbox-icon').visible).notOk('Se está mostrando el campo de hgi360')
    .click(Selector('#BtnGuardarTurnos span').withText('Guardar'))
    //Se valida la creación
    .wait(2000)
    .expect(Selector('#gridTurnos td').withText(CODIGO_TURNO).exists).ok()
//Se edita el turno
    .click(Selector('#gridTurnos [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1))
    .click(Selector('#txtTurno_HoraFinal .dx-lookup-field'))
    .typeText('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input','16')
    ;
    await seleccionarOpcion(t, HORA_FINAL_EDITADA);
    await t
    .click(Selector('#BtnGuardarTurnos span').withText('Guardar'))
//Se elimina el registro
    ;
await eliminarRegistroDesdeGrid(t, '#gridTurnos');
await t.switchToMainWindow();
await cerrarSesion(t);
}

fixture `Prueba Turnos Happgi Nomina - Test HappgiLite`
.page(testHappgiLiteNominaConfig.pagina);

test('Prueba Turnos Happgi - Test HappgiLite', async t => {
await ejecutarPrueba(t, testHappgiLiteNominaConfig, ingresarAplicacion);
});


fixture `Prueba Turnos Happgi Nomina - MiHappgi`
    .page(miHappgiNominaConfig.pagina);

test('Prueba Turnos Happgi - MiHappgi', async t => {
    await ejecutarPrueba(t, miHappgiNominaConfig, ingresarAplicacionMiHappgi);
});
