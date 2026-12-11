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

const CODIGO = 'MIBARRIO';
const DESCRIPCION = 'MIDESCRIPCION';
const DESCRIPCION_EDIT = 'MINUEVADESCRIPCION';

async function ejecutarPrueba(t, config, ingresar) {
    await ingresar(t, config);
        await abrirMaestros(t, 'BARRIOS');
        await eliminarRegistroSiExiste(t, '#gridBarrios', CODIGO);
        await t
            .click('#gridBarrios .dx-icon.dx-icon-add')
            .typeText('#txtBarrio_Codigofocus', CODIGO)
            .typeText('#txtBarrio_Descripcion .dx-texteditor-input', DESCRIPCION)
            .click(Selector('#BtnActualizarBarrio span').withText('Guardar'))
            .wait(3000)
            .expect(Selector('#gridBarrios td').withText(CODIGO).exists).ok()
            .click(Selector('#gridBarrios [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1))
            .click('#txtBarrio_Descripcion .dx-texteditor-input')
            .pressKey('ctrl+a')
            .pressKey('backspace')
            .typeText('#txtBarrio_Descripcion .dx-texteditor-input', DESCRIPCION_EDIT)
            .click(Selector('#BtnActualizarBarrio div').withText('Guardar'))
            .wait(4000);
        await eliminarRegistroDesdeGrid(t, '#gridBarrios');;
        await cerrarPestana(t);
        await cerrarSesion(t);
}

fixture `Prueba BARRIOS - Test Happgi`
    .page(testHappgiAdminConfig.pagina);

test('Prueba BARRIOS testhappgi CRUD - Test Happgi', async t => {
    await ejecutarPrueba(t, testHappgiAdminConfig, ingresarAplicacion);
});

// fixture `Prueba BARRIOS - MiHappgi`
//     .page(miHappgiAdminConfig.pagina);

// test('Prueba BARRIOS testhappgi CRUD - MiHappgi', async t => {
//     await ejecutarPrueba(t, miHappgiAdminConfig, ingresarAplicacionMiHappgi);
// });
