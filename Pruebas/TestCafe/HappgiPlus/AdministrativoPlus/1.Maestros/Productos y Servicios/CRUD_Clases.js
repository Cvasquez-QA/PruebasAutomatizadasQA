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

const CODIGO = 'miClase123';
const DESCRIPCION = 'MiDescripcionClase';
const DESCRIPCION_EDIT = 'MiNuevaDescripciónClase';
const TIPO = '2 - Productos';
const CONCEPTO = '0 - GENERAL';
const CONCEPTO_FILTRO = 'GENERAL';

async function ejecutarPrueba(t, config, ingresar) {
    await ingresar(t, config);
        await abrirMaestros(t, 'CLASES');
        await eliminarRegistroSiExiste(t, '#gridClases', CODIGO);
        await t
            .click('#gridClases .dx-icon.dx-icon-add')
            .typeText(Selector('#txtStrIdClase .dx-texteditor-input'), CODIGO)
            .click('#txtClase_Descripcion .dx-texteditor-input')
            .typeText('#txtClase_Descripcion .dx-texteditor-input', DESCRIPCION)
            .click(Selector('#txtClases_IntTipo .dx-lookup-field'))
            ;
    await seleccionarOpcion(t, TIPO);
    await t
            .click(Selector('#BtnActualizarClases span').withText('Guardar'))
            .wait(2000)
            .expect(Selector('td').withText(CODIGO).exists).ok('no se encuentra la clase')
            .wait(2000)
            .click(Selector('#gridClases [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1))
            .click(Selector('#txtClase_Descripcion .dx-texteditor-input'))
            .pressKey('ctrl+a')
            .pressKey('backspace')
            .typeText('#txtClase_Descripcion .dx-texteditor-input', DESCRIPCION_EDIT)
            .click(Selector('#txtClases_StrConcepto .dx-lookup-field'));
    
        await filtrarPor(t, CONCEPTO_FILTRO);
            await seleccionarOpcion(t, CONCEPTO);
    await t
            .click(Selector('#BtnActualizarClases span').withText('Guardar'))
            .wait(2000);
        await eliminarRegistroDesdeGrid(t, '#gridClases');
        await cerrarPestana(t);
        await cerrarSesion(t);
}

fixture `Prueba Clases - Test Happgi`
    .page(testHappgiAdminConfig.pagina);

test('Prueba Clases Completo testHappgi - Test Happgi', async t => {
    await ejecutarPrueba(t, testHappgiAdminConfig, ingresarAplicacion);
});

// fixture `Prueba Clases - MiHappgi`
//     .page(miHappgiAdminConfig.pagina);

// test('Prueba Clases Completo testHappgi - MiHappgi', async t => {
//     await ejecutarPrueba(t, miHappgiAdminConfig, ingresarAplicacionMiHappgi);
// });
