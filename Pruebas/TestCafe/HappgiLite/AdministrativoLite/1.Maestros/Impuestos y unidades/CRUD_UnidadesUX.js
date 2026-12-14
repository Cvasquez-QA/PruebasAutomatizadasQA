import { Selector } from 'testcafe';
import {
    ingresarAplicacion,
    abrirMaestros,
    seleccionarOpcion,
    eliminarRegistroSiExiste,
    cerrarSesion,
    cerrarPestana,
    eliminarRegistroDesdeGrid,
    ingresarAplicacionMiHappgi,
} from '../../../../../../Funciones/HelpersHappgi.js';
import { miHappgiAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiLiteAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

const CODIGO = 'codUni';
const DESCRIPCION = 'midescunidad';
const OPCION_CODIGO_DIAN = '91 - alimenta';
const DESCRIPCION_EDIT = 'minuevadescunidad';
const OPCION_CODIGO_DIAN_EDIT = 'A1 - 15 calorías C';

async function ejecutarPrueba(t, config, ingresar) {
    await ingresar(t, config);
        await abrirMaestros(t, 'UNIDADES');
        await eliminarRegistroSiExiste(t, '#gridUnidades', CODIGO);
        await t
            .click('#gridUnidades .dx-icon.dx-icon-add')
            .typeText('#txtStrIdUnidad', CODIGO)
            .typeText('#txtUnidad_Descripcion .dx-texteditor-input', DESCRIPCION)
            .click(Selector('#txtUnidad_Codigo_DIAN .dx-lookup-field'))
            ;
    await seleccionarOpcion(t, OPCION_CODIGO_DIAN);
    await t
            .click(Selector('#BtnGuardarUnidad span').withText('Guardar'))
            .wait(4000)
            .expect(Selector('#gridUnidades td').withText(CODIGO).exists).ok()
            .click(Selector('#gridUnidades [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1))
            .click('#txtUnidad_Descripcion .dx-texteditor-input')
            .pressKey('ctrl+a')
            .pressKey('backspace')
            .typeText('#txtUnidad_Descripcion .dx-texteditor-input', DESCRIPCION_EDIT)
            .click(Selector('#txtUnidad_Codigo_DIAN .dx-lookup-field'))
            ;
    await seleccionarOpcion(t, OPCION_CODIGO_DIAN_EDIT);
    await t
            .click(Selector('#BtnGuardarUnidad div').withText('Guardar'));
        await eliminarRegistroDesdeGrid(t, '#gridUnidades');
        await cerrarPestana(t);
        await cerrarSesion(t);
}

fixture `Prueba Unidades - Test HappgiLite`
    .page(testHappgiLiteAdminConfig.pagina);

test('Prueba Unidades CRUD testHappgi - Test HappgiLite', async t => {
    await ejecutarPrueba(t, testHappgiLiteAdminConfig, ingresarAplicacion);
});

// fixture `Prueba Unidades - MiHappgi`
//     .page(miHappgiAdminConfig.pagina);

// test('Prueba Unidades CRUD testHappgi - MiHappgi', async t => {
//     await ejecutarPrueba(t, miHappgiAdminConfig, ingresarAplicacionMiHappgi);
// });
