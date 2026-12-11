import { Selector } from 'testcafe';
import {
    filtrarPor,
    seleccionarOpcion,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    abrirMaestros,
    eliminarRegistroSiExiste,
    cerrarSesion,
    cerrarPestana,
    eliminarRegistroDesdeGrid,
} from '../../../../../../Funciones/HelpersHappgi.js';
import { miHappgiAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

const CODIGO = 'MiTipo123';
const DESCRIPCION = 'MiDescripcionTipo';
const DESCRIPCION_EDIT = 'minuevadescripcion';
const CONCEPTO_FILTRO = 'GENERAL';
const CONCEPTO = '0 - GENERAL';

async function ejecutarPrueba(t, config, ingresar) {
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
            .wait(1000)
            .click(Selector('#gridTipos [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1))
            .click(Selector('#txtTipo_Descripcion .dx-texteditor-input'))
            .pressKey('ctrl+a')
            .pressKey('backspace')
            .typeText('#txtTipo_Descripcion .dx-texteditor-input', DESCRIPCION_EDIT)
            .click(Selector('#txtMaestroTipo_Concepto .dx-lookup-field'));
    
        await filtrarPor(t, CONCEPTO_FILTRO);
        await t
            .wait(2000)
            ;
    await seleccionarOpcion(t, CONCEPTO);
    await t
            .click(Selector('#BtnGuardarTipo div').withText('Guardar'))
            .wait(2000);
        await eliminarRegistroDesdeGrid(t, '#gridTipos');
        await cerrarPestana(t);
        await cerrarSesion(t);
}

fixture `Prueba Tipos - Test Happgi`
    .page(testHappgiAdminConfig.pagina);

test('Prueba CRUD Tipos testHappgi - Test Happgi', async t => {
    await ejecutarPrueba(t, testHappgiAdminConfig, ingresarAplicacion);
});

// fixture `Prueba Tipos - MiHappgi`
//     .page(miHappgiAdminConfig.pagina);

// test('Prueba CRUD Tipos testHappgi - MiHappgi', async t => {
//     await ejecutarPrueba(t, miHappgiAdminConfig, ingresarAplicacionMiHappgi);
// });
