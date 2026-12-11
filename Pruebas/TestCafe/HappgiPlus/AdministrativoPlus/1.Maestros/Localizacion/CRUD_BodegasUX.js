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
import { testHappgiAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

const CODIGO = 'mibodega123';
const DESCRIPCION = 'descripcionmibodega';
const DIRECCION = 'direcciónmibidega123';
const TELEFONO = '1623456as';
const RESPONSABLE = 'nosé';
const DESCRIPCION_EDIT = 'nueva descripcion bodega';
const RESPONSABLE_EDIT = 'nuevoresponsablebodega';
const OPCION_PRECIO_1 = '1 - Precio 1';

async function ejecutarPrueba(t, config, ingresar) {
    await ingresar(t, config);
        await abrirMaestros(t, 'BODEGAS');
        await eliminarRegistroSiExiste(t, '#gridBodegas', CODIGO);
        await t
            .click('#gridBodegas .dx-icon.dx-icon-add')
            .typeText('#txtIdBodegafocus', CODIGO)
            .typeText('#txtBodega_Descripcion .dx-texteditor-input', DESCRIPCION)
            .typeText('#txtBodega_Direccion .dx-texteditor-input', DIRECCION)
            .typeText('#txtBodega_Telefono .dx-texteditor-input', TELEFONO)
            .click('#txtBodega_Responsable .dx-texteditor-input')
            .typeText('#txtBodega_Responsable .dx-texteditor-input', RESPONSABLE)
            .click(Selector('#txtBodega_ListaPrecios .dx-lookup-field'))
            .click(Selector('#txtBodega_Estado .dx-radiobutton-icon').nth(2))
            .click(Selector('#BtnActualizarBodega span').withText('Guardar'))
            .wait(4000)
            .expect(Selector('#gridBodegas td').withText(CODIGO).exists).ok()
            .click(Selector('#gridBodegas [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1))
            .click('#txtBodega_Descripcion .dx-texteditor-input')
            .pressKey('ctrl+a')
            .pressKey('backspace')
            .typeText('#txtBodega_Descripcion .dx-texteditor-input', DESCRIPCION_EDIT)
            .click('#txtBodega_Responsable .dx-texteditor-input')
            .pressKey('ctrl+a')
            .pressKey('backspace')
            .typeText('#txtBodega_Responsable .dx-texteditor-input', RESPONSABLE_EDIT)
            .click(Selector('#txtBodega_ListaPrecios .dx-lookup-field'))
            ;
    await seleccionarOpcion(t, OPCION_PRECIO_1);
    await t
            .click('#txtBodega_Estado .dx-radiobutton-icon')
            .click(Selector('#BtnActualizarBodega span').withText('Guardar'))
            .wait(4000);
        await eliminarRegistroDesdeGrid(t, '#gridBodegas');
        await cerrarPestana(t);
        await cerrarSesion(t);
}

fixture `Prueba Bodegas - Test Happgi`
    .page(testHappgiAdminConfig.pagina);

test('Prueba Bodegas testhappgi CRUD - Test Happgi', async t => {
    await ejecutarPrueba(t, testHappgiAdminConfig, ingresarAplicacion);
});

// fixture `Prueba Bodegas - MiHappgi`
//     .page(miHappgiAdminConfig.pagina);

// test('Prueba Bodegas testhappgi CRUD - MiHappgi', async t => {
//     await ejecutarPrueba(t, miHappgiAdminConfig, ingresarAplicacionMiHappgi);
// });
