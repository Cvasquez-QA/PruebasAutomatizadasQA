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

const CODIGO = 'MICODIGO123VENDEDOR';
const NOMBRE = 'VENDEDORCITO';
const NOMBRE_EDIT = 'Vendedor Pérez';
const FILTRO_GENERAL = 'General';
const OPCION_GENERAL = '0 - GENERAL';

async function ejecutarPrueba(t, config, ingresar) {
    await ingresar(t, config);
        await abrirMaestros(t, 'VENDEDORES');
        await eliminarRegistroSiExiste(t, '#gridVendedores', CODIGO);
        await t
            .click(Selector('#gridVendedores .dx-icon.dx-icon-add'))
            .typeText('#txtVendedor_Codigo', CODIGO)
            .typeText('#txtVendedores_Nombre .dx-texteditor-input', NOMBRE)
            .click('#txtVendedores_ReporteA .dx-lookup-field');
    
        await filtrarPor(t, FILTRO_GENERAL);
        await t
            .wait(2000)
            ;
    await seleccionarOpcion(t, OPCION_GENERAL);
    await t
            .click('#txtVendedores_Sucursal .dx-lookup-field');
    
        await filtrarPor(t, FILTRO_GENERAL);
        await t
            .wait(2000)
            ;
    await seleccionarOpcion(t, OPCION_GENERAL);
    await t
            .click('#txtVendedores_Activo .dx-checkbox-icon')
            .click(Selector('#BtnGuardarVendedor div').withText('Guardar'))
            .wait(3000)
            .expect(Selector('#gridVendedores td').withText(CODIGO).exists).ok()
            .click(Selector('#gridVendedores [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1))
            .click('#txtVendedores_Nombre .dx-texteditor-input')
            .pressKey('backspace')
            .pressKey('ctrl+a')
            .typeText('#txtVendedores_Nombre .dx-texteditor-input', NOMBRE_EDIT)
            .click(Selector('#BtnGuardarVendedor span').withText('Guardar'))
            .wait(4000);
        await eliminarRegistroDesdeGrid(t, '#gridVendedores');
        await cerrarPestana(t);
        await cerrarSesion(t);
}

fixture `Prueba Vendedores - Test Happgi`
    .page(testHappgiAdminConfig.pagina);

test('Prueba CRUD Vendedor testhappgi - Test Happgi', async t => {
    await ejecutarPrueba(t, testHappgiAdminConfig, ingresarAplicacion);
});

// fixture `Prueba Vendedores - MiHappgi`
//     .page(miHappgiAdminConfig.pagina);

// test('Prueba CRUD Vendedor testhappgi - MiHappgi', async t => {
//     await ejecutarPrueba(t, miHappgiAdminConfig, ingresarAplicacionMiHappgi);
// });
