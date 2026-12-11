import { Selector } from 'testcafe';
import { abrirMaestros, cerrarPestana, cerrarSesion, ingresarAplicacion, eliminarRegistroDesdeGrid, ingresarAplicacionMiHappgi } from '../../../../../../Funciones/HelpersHappgi.js';
import { testHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

const CODIGO = 'MICODIGO123VENDEDOR';

async function ejecutarPruebaVendedoresTesthappgi(t, config, ingresar) {
    await ingresar(t, config);
    await abrirMaestros(t, 'VENDEDORES');

        if(await Selector('#gridVendedores td').withText(CODIGO).exists){
    await eliminarRegistroDesdeGrid(t, '#gridVendedores');
        }
        await t
        .click(Selector('#gridVendedores .dx-icon.dx-icon-add'))
    //Se comienza con la inserción de datos para la creación del VENDEDOR
        .typeText('#txtVendedor_Codigo', CODIGO)
        .typeText('#txtVendedores_Nombre .dx-texteditor-input', 'VENDEDORCITO')
        .click('#txtVendedores_ReporteA .dx-lookup-field')
        .click(Selector('.dx-item-content').withText('GENERAL'))
        .click('#txtVendedores_Sucursal .dx-lookup-field')
        .click(Selector('.dx-item-content').withText('GENERAL'))
        .click('#txtVendedores_Activo .dx-checkbox-icon')
        .click(Selector('#BtnActualizarVendedor div').withText('Guardar'))
        //El sistema permite guardar un VENDEDOR sin ReporteA
    //Se valida su creación 
        .wait(3000)
        .expect(Selector('#gridVendedores td').withText(CODIGO).exists).ok()
    //Se edita el vendedor
        .click(Selector('#gridVendedores [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1))
        .click('#txtVendedores_Nombre .dx-texteditor-input')
        .pressKey('backspace')
        .pressKey('ctrl+a')
        .typeText('#txtVendedores_Nombre .dx-texteditor-input', 'Vendedor Pérez')
        .click(Selector('#BtnActualizarVendedor span').withText('Guardar'))
    //Se elimina el vendedor
        .wait(4000);
    await eliminarRegistroDesdeGrid(t, '#gridVendedores');
    await cerrarPestana(t);
    await cerrarSesion(t);

}

fixture `Prueba Vendedores - Test Happgi`
    .page(testHappgiPosConfig.pagina);

test('Prueba CRUD Vendedores TestHappgi - Test Happgi', async t => {
    await ejecutarPruebaVendedoresTesthappgi(t, testHappgiPosConfig, ingresarAplicacion);
});

fixture `Prueba Vendedores - MiHappgi`
    .page(miHappgiPosConfig.pagina);

test('Prueba CRUD Vendedores TestHappgi - MiHappgi', async t => {
    await ejecutarPruebaVendedoresTesthappgi(t, miHappgiPosConfig, ingresarAplicacionMiHappgi);
});
