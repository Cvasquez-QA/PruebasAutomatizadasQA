import { Selector } from 'testcafe';
import {
    abrirMaestros,
    cerrarSesion,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    cerrarPestana,
} from '../../../../../../../Funciones/HelpersHappgi.js';
import { miHappgiAdminConfig } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiLiteAdminConfig } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js'; 

const CODIGO_TRANSACCION = '01';
const DESCRIPCION_TRANSACCION = 'pruebaDuplicado';
const CODIGO_CALENDARIO = '01';

async function ejecutarPrueba(t, config, ingresar) {
    await ingresar(t, config);
        await abrirMaestros(t, 'TRANSACCIONES');
        await t
            .click('#gridTransacciones .dx-icon.dx-icon-add')
            .typeText('#txtIntIdTransaccion', CODIGO_TRANSACCION)
            .typeText('#TxtTransaccion_Descripcion .dx-texteditor-input', DESCRIPCION_TRANSACCION)
            .click(Selector('#BtnGuardarTransaccion span').withText('Guardar'))
            let mensaje= Selector('#swal2-content').innerText;
            await t
            .expect(mensaje).contains('Ya existe un registro con','El sistema no está mostrando el mensaje prestablecido para cuando se inserta un duplicado')//Código '2025-72' Error inesperado al agregar la entidad.
            .click(Selector('button').withText('Aceptar').filterVisible().nth(0))
            .wait(2000);
    /////PRUEBA CALENDARIO
        //Se ingresa al maestro de Calendario
            
        await cerrarPestana(t);
        await abrirMaestros(t, 'CALENDARIO');
        await t
            .click('#gridCalendario .dx-icon.dx-icon-add')
            .typeText('#txtIdCalendario', CODIGO_CALENDARIO)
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
            .click(Selector('button').withText('Aceptar').filterVisible().nth(0))
            //.click(Selector('#BtnGuardarCalendario div').withText('Guardar'))
            .expect(mensaje).contains('Ya existe un registro con','El sistema no está mostrando el mensaje prestablecido para cuando se inserta un duplicado')//Código '2025-72' Error inesperado al agregar la entidad.;
        await cerrarPestana(t);
        await cerrarSesion(t);
}

fixture `Prueba Duplicados - Test HappgiLite`
    .page(testHappgiLiteAdminConfig.pagina);

test('Prueba Inserción Duplicados - CONFIGURACIÓN - Test HappgiLite', async t => {
    await ejecutarPrueba(t, testHappgiLiteAdminConfig, ingresarAplicacion);
});

// fixture `Prueba Duplicados - MiHappgi`
//     .page(miHappgiAdminConfig.pagina);

// test('Prueba Inserción Duplicados - CONFIGURACIÓN - MiHappgi', async t => {
//     await ejecutarPrueba(t, miHappgiAdminConfig, ingresarAplicacionMiHappgi);
// });
