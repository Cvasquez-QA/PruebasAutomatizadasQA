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

const CODIGO = 'MiSubCC';
const DESCRIPCION = 'MIDESCRIPCION';
const DESCRIPCION_EDIT = 'MINUEVADESCRIPCION';

async function ejecutarPrueba(t, config, ingresar) {
    await ingresar(t, config);
        await abrirMaestros(t, 'SUBCENTRO DE COSTO');
        await eliminarRegistroSiExiste(t, '#gridSubCentrosCostos', CODIGO);
        await t
            .click('#gridSubCentrosCostos .dx-icon.dx-icon-add')
            .typeText('#txtSubCentroCosto_Codigofocus', CODIGO)
            .typeText('#txtSubCentroCosto_Descripcion .dx-texteditor-input', DESCRIPCION)
            .click('#txtSubCentroCosto_Estado .dx-checkbox-icon')
            .click(Selector('#BtnActualizarSubCentroCosto span').withText('Guardar'))
            .wait(3000)
            .expect(Selector('#gridSubCentrosCostos td').withText(CODIGO).exists).ok()
            .click(Selector('#gridSubCentrosCostos [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1))
            .click('#txtSubCentroCosto_Descripcion .dx-texteditor-input')
            .pressKey('ctrl+a')
            .pressKey('backspace')
            .typeText('#txtSubCentroCosto_Descripcion .dx-texteditor-input', DESCRIPCION_EDIT)
            .click(Selector('#BtnActualizarSubCentroCosto div').withText('Guardar'))
            .wait(4000);
        await eliminarRegistroDesdeGrid(t, '#gridSubCentrosCostos');;
        await cerrarPestana(t);
        await cerrarSesion(t);
}

fixture `Prueba SUBCENTROS DE COSTO - Test Happgi`
    .page(testHappgiAdminConfig.pagina);

test('Prueba SUBCENTROS DE COSTO testhappgi CRUD - Test Happgi', async t => {
    await ejecutarPrueba(t, testHappgiAdminConfig, ingresarAplicacion);
});

// fixture `Prueba SUBCENTROS DE COSTO - MiHappgi`
//     .page(miHappgiAdminConfig.pagina);

// test('Prueba SUBCENTROS DE COSTO testhappgi CRUD - MiHappgi', async t => {
//     await ejecutarPrueba(t, miHappgiAdminConfig, ingresarAplicacionMiHappgi);
// });
