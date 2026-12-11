import { Selector } from 'testcafe';
import { abrirMaestros, cerrarPestana, cerrarSesion, ingresarAplicacion, ingresarAplicacionMiHappgi } from '../../../../../../../Funciones/HelpersHappgi.js';
import { testHappgiPosConfig } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js';

async function ejecutarPruebaInserciNDuplicadosConfiguraci(t, config, ingresar) {
    await ingresar(t, config);
    await abrirMaestros(t, 'TRANSACCIONES');
    await t
        .click('#gridTransacciones .dx-icon.dx-icon-add')
        .typeText('#txtIntIdTransaccion', '01')
        .typeText('#TxtTransaccion_Descripcion .dx-texteditor-input', 'pruebaDuplicado')
        .click(Selector('#BtnGuardarTransaccion span').withText('Guardar'))
        let mensaje= Selector('#swal2-content').innerText;
        await t
        .expect(mensaje).contains('Ya existe un registro con','El sistema no está mostrando el mensaje prestablecido para cuando se inserta un duplicado')//Código '2025-72' Error inesperado al agregar la entidad.
        .click(Selector('button').withText('Aceptar'))
        .wait(2000)
    await cerrarPestana(t);
    await abrirMaestros(t, 'CALENDARIO');
    await t
        .click('#gridCalendario .dx-icon.dx-icon-add')
        .typeText('#txtIdCalendario', '01')
        .wait(200)
        .click('#txtCalendario_FechaInicial .dx-texteditor-input')
        .pressKey('2')
        .pressKey('0')
        .pressKey('2')
        .pressKey('5')
        .pressKey('0')
        .pressKey('1')
        .pressKey('0')
        .pressKey('1')
        //.typeText('#txtCalendario_FechaInicial .dx-dropdowneditor-icon','2024-09-01')
        //.typeText('#txtCalendario_FechaFinal .dx-dropdowneditor-icon','2024-09-01')
        .doubleClick('#txtCalendario_FechaFinal .dx-texteditor-input')
        .pressKey('2')
        .pressKey('0')
        .pressKey('2')
        .pressKey('5')
        .pressKey('0')
        .pressKey('1')
        .pressKey('3')
        .pressKey('1')
        .click(Selector('#BtnGuardarCalendario div').withText('Guardar'))
        .wait(1000)
        .click(Selector('button').withText('Aceptar'))
        //.click(Selector('#BtnGuardarCalendario div').withText('Guardar'))
        .expect(mensaje).contains('Ya existe un registro con','El sistema no está mostrando el mensaje prestablecido para cuando se inserta un duplicado')//Código '2025-72' Error inesperado al agregar la entidad.
        await cerrarPestana(t);
    await cerrarSesion(t);

}

fixture `Prueba - Test Happgi`
    .page(testHappgiPosConfig.pagina);

test('Prueba Inserción Duplicados - CONFIGURACIÓN - Test Happgi', async t => {
    await ejecutarPruebaInserciNDuplicadosConfiguraci(t, testHappgiPosConfig, ingresarAplicacion);
});

fixture `Prueba - MiHappgi`
    .page(miHappgiPosConfig.pagina);

test('Prueba Inserción Duplicados - CONFIGURACIÓN - MiHappgi', async t => {
    await ejecutarPruebaInserciNDuplicadosConfiguraci(t, miHappgiPosConfig, ingresarAplicacionMiHappgi);
});
