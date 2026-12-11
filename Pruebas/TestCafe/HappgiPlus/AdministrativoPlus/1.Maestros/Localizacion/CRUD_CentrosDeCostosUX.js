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

const CODIGO = 'MiCentroCosto';
const DESCRIPCION = 'MIDESCRIPCION';
const DESCRIPCION_EDIT = 'MINUEVADESCRIPCION';

async function ejecutarPrueba(t, config, ingresar) {
    await ingresar(t, config);
        await abrirMaestros(t, 'CENTRO DE COSTO');
        await eliminarRegistroSiExiste(t, '#gridCentrosCostos', CODIGO);
        await t
            .click('#gridCentrosCostos .dx-icon.dx-icon-add')
            .typeText('#txtCentroCosto_Codigofocus', CODIGO)
            .typeText('#txtCentroCosto_Descripcion .dx-texteditor-input', DESCRIPCION)
            .click('#txtCentroCosto_Estado .dx-checkbox-icon')
            .click(Selector('#BtnActualizarCentroCosto span').withText('Guardar'))
            .wait(3000)
            .expect(Selector('#gridCentrosCostos td').withText(CODIGO).exists).ok()
            .click(Selector('#gridCentrosCostos [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1))
            .click('#txtCentroCosto_Descripcion .dx-texteditor-input')
            .pressKey('ctrl+a')
            .pressKey('backspace')
            .typeText('#txtCentroCosto_Descripcion .dx-texteditor-input', DESCRIPCION_EDIT)
            .click(Selector('#BtnActualizarCentroCosto div').withText('Guardar'))
            .wait(4000);
        await eliminarRegistroDesdeGrid(t, '#gridCentrosCostos');;
        await cerrarPestana(t);
        await cerrarSesion(t);
}

fixture `Prueba CENTROS DE COSTO - Test Happgi`
    .page(testHappgiAdminConfig.pagina);

test('Prueba CENTROS DE COSTO testhappgi CRUD - Test Happgi', async t => {
    await ejecutarPrueba(t, testHappgiAdminConfig, ingresarAplicacion);
});

// fixture `Prueba CENTROS DE COSTO - MiHappgi`
//     .page(miHappgiAdminConfig.pagina);

// test('Prueba CENTROS DE COSTO testhappgi CRUD - MiHappgi', async t => {
//     await ejecutarPrueba(t, miHappgiAdminConfig, ingresarAplicacionMiHappgi);
// });
