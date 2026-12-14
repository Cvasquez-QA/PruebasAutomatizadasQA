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
import { testHappgiLiteAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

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

fixture `Prueba ActividadesEco - Test HappgiLite`
    .page(testHappgiLiteAdminConfig.pagina);

test('Prueba CRUD ActividadesEco testHappgi - Test HappgiLite', async t => {
    await ejecutarPrueba(t, testHappgiLiteAdminConfig, ingresarAplicacion);
});

// fixture `Prueba ActividadesEco - MiHappgi`
//     .page(miHappgiAdminConfig.pagina);

// test('Prueba CRUD ActividadesEco testHappgi - MiHappgi', async t => {
//     await ejecutarPrueba(t, miHappgiAdminConfig, ingresarAplicacionMiHappgi);
// });
