import { Selector } from 'testcafe';
import {
    abrirHerramientas360,
    cerrarSesion360,
    ingresarAplicacion,
    seleccionarOpcion,
    cerrarPestana360,
    limpiarCacheChromeTestCafe
} from '../../../../../../Funciones/HelpersHgi360Web.js';
import { testAdmin8901Config, hgiAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

const TRANSACCION = '01 - FACTURA DE VENTA ELECTRÓNICA';
const GRUPO = '10';
const MENSAJE_PROCESO_FINALIZADO = 'Proceso finalizado.';

async function ejecutarPruebaHerramientasContabilidad(t, config) {
    await ingresarAplicacion(t, config);
        await abrirHerramientas360(t, 'Contabilidad');
        await t
            .switchToIframe(Selector('iframe').withAttribute('id', /^iframe_tab_/))
            .wait(1500)
            //
            .click(Selector('#TxtContabilidad_Transaccion .dx-lookup-field'))
            ;
    await seleccionarOpcion(t, TRANSACCION);
    await t
            //.click('#txtContabilidad_Grupo .dx-texteditor-input')
            .pressKey('ctrl+a')
            .pressKey('backspace')
            .typeText('#txtContabilidad_Grupo .dx-texteditor-input', GRUPO)
            .click(Selector('#BtnContabilidad_Generar span').withText('Generar'))
            .expect(Selector('#swal2-content').innerText).eql(MENSAJE_PROCESO_FINALIZADO,'Ocurrió algun error')
            .click(Selector('button').withText('Aceptar').nth(1))
        await cerrarPestana360(t);
        await cerrarSesion360(t);
}

fixture `Herramientas-Contabilidad - Test Hgi360 Standard`
    .page(testAdmin8901Config.pagina)
    .afterEach(async t => {
        await limpiarCacheChromeTestCafe(t);
    });

test('Prueba Contabilidad - Test Hgi360 Standard', async t => {
    await ejecutarPruebaHerramientasContabilidad(t, testAdmin8901Config);
});

// fixture `Herramientas-Contabilidad - Hgi360 Admin`
//     .page(hgiAdminConfig.pagina)
//     .afterEach(async t => {
//         await limpiarCacheChromeTestCafe(t);
//     });
// 
// test('Prueba Contabilidad - Hgi360 Admin', async t => {
//     await ejecutarPruebaHerramientasContabilidad(t, hgiAdminConfig);
// });
// 