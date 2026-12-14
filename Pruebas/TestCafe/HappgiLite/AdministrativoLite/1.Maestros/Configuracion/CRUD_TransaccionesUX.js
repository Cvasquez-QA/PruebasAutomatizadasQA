import { Selector } from 'testcafe';
import {
    ingresarAplicacion,
    abrirMaestros,
    eliminarRegistroSiExiste,
    cerrarSesion,
    cerrarPestana,
    ingresarAplicacionMiHappgi,
} from '../../../../../../Funciones/HelpersHappgi.js';
import { miHappgiAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiLiteAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

const CODIGO = 'mitransaccion123';
const DESCRIPCION = 'midesctransaccion';
const DESCRIPCION_EDIT = 'minuevadesc';

async function ejecutarPrueba(t, config, ingresar) {
    await ingresar(t, config);
        await abrirMaestros(t, 'TRANSACCIONES');
        await eliminarRegistroSiExiste(t, '#gridTransacciones', CODIGO);
        await t
            .click('#gridTransacciones .dx-icon.dx-icon-add')
            .wait(1500)
            .typeText('#txtIntIdTransaccion', CODIGO)
            .typeText('#TxtTransaccion_Descripcion .dx-texteditor-input', DESCRIPCION)
            .click(Selector('#BtnGuardarTransaccion span').withText('Guardar'))
            .wait(2000)
            .expect(Selector('#gridTransacciones td').withText(CODIGO).exists).ok()
            .click(Selector('#gridTransacciones [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1))
            .wait(1500)
            .click('#TxtTransaccion_Descripcion .dx-texteditor-input')
            .pressKey('ctrl+a')
            .pressKey('backspace')
            .typeText('#TxtTransaccion_Descripcion .dx-texteditor-input', DESCRIPCION_EDIT)
            .click(Selector('#BtnGuardarTransaccion span').withText('Guardar'))
            .wait(2000);
        await eliminarRegistroSiExiste(t, '#gridTransacciones', CODIGO);
        await cerrarPestana(t);
        await cerrarSesion(t);
}

fixture `Prueba CRUD Transaccion - Test HappgiLite`
    .page(testHappgiLiteAdminConfig.pagina);

test('Prueba CRUD Transaccion testhappgi - Test HappgiLite', async t => {
    await ejecutarPrueba(t, testHappgiLiteAdminConfig, ingresarAplicacion);
});

// fixture `Prueba CRUD Transaccion - MiHappgi`
//     .page(miHappgiAdminConfig.pagina);

// test('Prueba CRUD Transaccion testhappgi - MiHappgi', async t => {
//     await ejecutarPrueba(t, miHappgiAdminConfig, ingresarAplicacionMiHappgi);
// });
