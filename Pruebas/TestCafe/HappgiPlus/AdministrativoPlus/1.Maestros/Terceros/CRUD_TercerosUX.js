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

const CODIGO = 'pruebaCodigoActividadEco';
const DESCRIPCION = 'descActividadEco';
const DESCRIPCION_EDIT = 'nuevaDescActividadEco';

async function ejecutarPrueba(t, config, ingresar) {
    await ingresar(t, config);
        await abrirMaestros(t, 'ACTIVIDADES ECO');
        await eliminarRegistroSiExiste(t, '#gridActividadesEconomicas', CODIGO);
        await t
            .click(Selector('#gridActividadesEconomicas .dx-icon.dx-icon-add'))
            .typeText('#txtStrIdActividadEco', CODIGO)
            .typeText('#txtActividadEconomica_Descripcion', DESCRIPCION)
            .click(Selector('#BtnGuardarActividadEconomica span').withText('Guardar'))
            .wait(3000)
            .expect(Selector('#gridActividadesEconomicas td').withText(CODIGO).exists).ok()
            .click(Selector('#gridActividadesEconomicas [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1))
            .click('#txtActividadEconomica_Descripcion')
            .pressKey('ctrl+a')
            .pressKey('backspace')
            .typeText('#txtActividadEconomica_Descripcion .dx-texteditor-input', DESCRIPCION_EDIT)
            .click(Selector('#BtnGuardarActividadEconomica span').withText('Guardar'))
            .wait(4000);
        await eliminarRegistroDesdeGrid(t, '#gridActividadesEconomicas');;
        await cerrarPestana(t);
        await cerrarSesion(t);
}

fixture `Prueba ActividadesEco - Test Happgi`
    .page(testHappgiAdminConfig.pagina);

test('Prueba CRUD ActividadesEco testHappgi - Test Happgi', async t => {
    await ejecutarPrueba(t, testHappgiAdminConfig, ingresarAplicacion);
});

// fixture `Prueba ActividadesEco - MiHappgi`
//     .page(miHappgiAdminConfig.pagina);

// test('Prueba CRUD ActividadesEco testHappgi - MiHappgi', async t => {
//     await ejecutarPrueba(t, miHappgiAdminConfig, ingresarAplicacionMiHappgi);
// });
