import { Selector } from 'testcafe';
import { abrirMaestros, cerrarPestana, cerrarSesion, eliminarRegistroSiExiste, ingresarAplicacion, eliminarRegistroDesdeGrid, ingresarAplicacionMiHappgi } from '../../../../../../Funciones/HelpersHappgi.js';
import { testHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
const CODIGO = 'mitransaccion123';

async function ejecutarPruebaTransaccionTesthappgi(t, config, ingresar) {
    await ingresar(t, config);
    await abrirMaestros(t, 'TRANSACCIONES');
    await eliminarRegistroSiExiste(t, '#gridTransacciones', CODIGO)
        await t
        .click('#gridTransacciones .dx-icon.dx-icon-add')
        .wait(1500)
        .typeText('#txtIntIdTransaccion', CODIGO)
        .typeText('#TxtTransaccion_Descripcion .dx-texteditor-input', 'midesctransaccion')
        .click(Selector('#BtnGuardarTransaccion span').withText('Guardar'))
        //.click(Selector('button').withText('Aceptar'))
    //Se valida la creación
        .wait(2000)
        .expect(Selector('#gridTransacciones td').withText(CODIGO).exists).ok()
    //Se edita
        .click(Selector('#gridTransacciones [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1))
        .wait(1500)
        .click('#TxtTransaccion_Descripcion .dx-texteditor-input')
        .pressKey('ctrl+a')
        .pressKey('backspace')
        .typeText('#TxtTransaccion_Descripcion .dx-texteditor-input', 'minuevadesc')
        //.expect(Selector('#txtTransaccion_Tipo .dx-texteditor-input').withText('Documentos').exists).ok()
        .click(Selector('#BtnGuardarTransaccion span').withText('Guardar'))
        //.click(Selector('button').withText('Aceptar'))
        .wait(2000)
    //Se elimina la Transaccion
        .expect(Selector('#gridTransacciones td').withText(CODIGO).exists).ok();
    await eliminarRegistroDesdeGrid(t, '#gridTransacciones');;
    await cerrarPestana(t);
    await cerrarSesion(t);

}

fixture `Prueba - Test Happgi`
    .page(testHappgiPosConfig.pagina);

test('Prueba Transaccion testhappgi - Test Happgi', async t => {
    await ejecutarPruebaTransaccionTesthappgi(t, testHappgiPosConfig, ingresarAplicacion);
});

fixture `Prueba - MiHappgi`
    .page(miHappgiPosConfig.pagina);

test('Prueba Transaccion testhappgi - MiHappgi', async t => {
    await ejecutarPruebaTransaccionTesthappgi(t, miHappgiPosConfig, ingresarAplicacionMiHappgi);
});
