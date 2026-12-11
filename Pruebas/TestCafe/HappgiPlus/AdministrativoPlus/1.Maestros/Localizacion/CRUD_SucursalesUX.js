import { Selector } from 'testcafe';
import {
    ingresarAplicacion,
    abrirMaestros,
    eliminarRegistroSiExiste,
    cerrarSesion,
    cerrarPestana,
    eliminarRegistroDesdeGrid,
    ingresarAplicacionMiHappgi,
} from '../../../../../../Funciones/HelpersHappgi.js';
import { miHappgiAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

const CODIGO = 'MiSucursal';
const DESCRIPCION = 'MIDESCRIPCION';
const DESCRIPCION_EDIT = 'MINUEVADESCRIPCION';

async function ejecutarPrueba(t, config, ingresar) {
    await ingresar(t, config);
        await abrirMaestros(t, 'SUCURSALES');
        await eliminarRegistroSiExiste(t, '#gridSucursales', CODIGO);
        await t
            .click('#gridSucursales .dx-icon.dx-icon-add')
            .typeText('#txtStrIdSucursalfocus', CODIGO)
            .typeText('#txtSucursales_Descripcion .dx-texteditor-input', DESCRIPCION)
            .click('#txtSucursales_IntEstado .dx-checkbox-icon')
            .click(Selector('#BtnActualizarSucursal span').withText('Guardar'))
            .wait(3000)
            .expect(Selector('#gridSucursales td').withText(CODIGO).exists).ok()
            .click(Selector('#gridSucursales [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1))
            .click('#txtSucursales_Descripcion .dx-texteditor-input')
            .pressKey('ctrl+a')
            .pressKey('backspace')
            .typeText('#txtSucursales_Descripcion .dx-texteditor-input', DESCRIPCION_EDIT)
            .click(Selector('#BtnActualizarSucursal div').withText('Guardar'))
            .wait(4000);
        await eliminarRegistroDesdeGrid(t, '#gridSucursales');;
        await cerrarPestana(t);
        await cerrarSesion(t);
}

fixture `Prueba Sucursales - Test Happgi`
    .page(testHappgiAdminConfig.pagina);

test('Prueba Sucursales testhappgi CRUD - Test Happgi', async t => {
    await ejecutarPrueba(t, testHappgiAdminConfig, ingresarAplicacion);
});

// fixture `Prueba Sucursales - MiHappgi`
//     .page(miHappgiAdminConfig.pagina);

// test('Prueba Sucursales testhappgi CRUD - MiHappgi', async t => {
//     await ejecutarPrueba(t, miHappgiAdminConfig, ingresarAplicacionMiHappgi);
// });
