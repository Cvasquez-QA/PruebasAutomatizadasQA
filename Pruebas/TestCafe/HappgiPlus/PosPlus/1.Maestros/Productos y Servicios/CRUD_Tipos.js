import { Selector } from 'testcafe';
import { abrirMaestros, cerrarPestana, cerrarSesion, eliminarRegistroSiExiste, ingresarAplicacion, ingresarAplicacionMiHappgi } from '../../../../../../Funciones/HelpersHappgi.js';
import { testHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';


const CODIGO = 'MiTipo123';
const DESCRIPCION = 'MiDescripcionTipo';
const NUEVA_DESCRIPCION = 'minuevadescripcion';

async function ejecutarPruebaTiposHappgi(t, config, ingresar) {
    await ingresar(t, config);
    await abrirMaestros(t, 'TIPOS');
    await eliminarRegistroSiExiste(t, '#gridTipos', CODIGO);
    await t
        .click('#gridTipos .dx-icon.dx-icon-add')
        .typeText('#txtStrIdTipo', CODIGO)
        .typeText('#txtTipo_Descripcion .dx-texteditor-input', DESCRIPCION)
        .click(Selector('#BtnGuardarTipo span').withText('Guardar'))
        .wait(2000)
        .expect(Selector('td').withText(CODIGO).exists).ok()
        .click(Selector('#gridTipos [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1))
        .click(Selector('#txtTipo_Descripcion .dx-texteditor-input'))
        .pressKey('ctrl+a')
        .pressKey('backspace')
        .typeText('#txtTipo_Descripcion .dx-texteditor-input', NUEVA_DESCRIPCION)
        .click(Selector('#txtMaestroTipo_Concepto .dx-lookup-field'))
        .click(Selector('.dx-item-content').withText('0 - GENERAL'))
        .click(Selector('#BtnGuardarTipo div').withText('Guardar'))
        .wait(2000);
    await eliminarRegistroSiExiste(t, '#gridTipos', CODIGO);
    await cerrarPestana(t);
    await cerrarSesion(t);

}

fixture `Prueba Tipos - Test Happgi`
    .page(testHappgiPosConfig.pagina);

test('Prueba Tipos Happgi CRUD - Test Happgi', async t => {
    await ejecutarPruebaTiposHappgi(t, testHappgiPosConfig, ingresarAplicacion);
});

fixture `Prueba Tipos - MiHappgi`
    .page(miHappgiPosConfig.pagina);

test('Prueba Tipos Happgi CRUD - MiHappgi', async t => {
    await ejecutarPruebaTiposHappgi(t, miHappgiPosConfig, ingresarAplicacionMiHappgi);
});
