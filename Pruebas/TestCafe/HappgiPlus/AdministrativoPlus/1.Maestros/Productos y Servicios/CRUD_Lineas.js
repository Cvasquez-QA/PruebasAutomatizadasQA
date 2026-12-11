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

const CODIGO = '123456';
const DESCRIPCION = 'MiDescripciónLinea';
const DESCRIPCION_EDIT = 'MiNuevaDescripciónLinea';

async function ejecutarPrueba(t, config, ingresar) {
    await ingresar(t, config);
        await abrirMaestros(t, 'LINEAS');
        await eliminarRegistroSiExiste(t, '#gridLineas', CODIGO);
        await t
            .click('#gridLineas .dx-icon.dx-icon-add')
            .typeText('#txtStrIdLinea', CODIGO)
            .typeText('#txtLineas_Descripcion .dx-texteditor-input', DESCRIPCION)
            .click(Selector('#BtnGuardarLinea div').withText('Guardar'))
            .wait(3000)
            .expect(Selector('td').withText(CODIGO).exists).ok()
            .click(Selector('#gridLineas [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1))
            .click('#txtLineas_Descripcion .dx-texteditor-input')
            .pressKey('ctrl+a')
            .pressKey('backspace')
            .typeText('#txtLineas_Descripcion .dx-texteditor-input', DESCRIPCION_EDIT)
            .click(Selector('#BtnGuardarLinea div').withText('Guardar'))
            .wait(3000);
        await eliminarRegistroDesdeGrid(t, '#gridLineas');;
        await cerrarPestana(t);
        await cerrarSesion(t);
}

fixture `Prueba Lineas - Test Happgi`
    .page(testHappgiAdminConfig.pagina);

test('Prueba Líneas testhappgi - Test Happgi', async t => {
    await ejecutarPrueba(t, testHappgiAdminConfig, ingresarAplicacion);
});

// fixture `Prueba Lineas - MiHappgi`
//     .page(miHappgiAdminConfig.pagina);

// test('Prueba Líneas testhappgi - MiHappgi', async t => {
//     await ejecutarPrueba(t, miHappgiAdminConfig, ingresarAplicacionMiHappgi);
// });
