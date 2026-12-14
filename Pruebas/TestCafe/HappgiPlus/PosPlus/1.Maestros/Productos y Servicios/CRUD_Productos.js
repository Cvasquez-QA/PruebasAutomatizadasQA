import { Selector } from 'testcafe';
import { abrirMaestros, cerrarPestana, cerrarSesion, eliminarRegistroSiExiste, ingresarAplicacion, eliminarRegistroDesdeGrid, ingresarAplicacionMiHappgi } from '../../../../../../Funciones/HelpersHappgi.js';
import { testHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

const CODIGO = '141516';

async function ejecutarPruebaProductos(t, config, ingresar) {
    await ingresar(t, config);
    await abrirMaestros(t, 'PRODUCTOS')
        //Se valida si está creado el registro y en caso de que si, lo elimina;
    await eliminarRegistroSiExiste(t, '#gridProductos', CODIGO)
        await t          
        .click(Selector('#gridProductos .dx-icon.dx-icon-add'))
    //Se inicia inserción de producto
        .typeText('#txtStrIdProducto', CODIGO)    
        .typeText('#txtProducto_Descripcion .dx-texteditor-input', 'MIDESCRIPCION')
        .click(Selector('#txtProductos_StrLinea div').withText('GENERAL').nth(1))
        .typeText(Selector('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input'),'01')
        .wait(2000)
        .click(Selector('[data-bind="dxControlsDescendantBindings: true"] div').withText('01 - ON PREMISE').nth(8))
        .click(Selector('#txtProductos_StrGrupo div').withText('GENERAL').nth(1))
        .typeText(Selector('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input'),'01')
        .wait(2000)
        .click(Selector('[data-bind="dxControlsDescendantBindings: true"] div').withText('01 - ADMINISTRATIVO').nth(8))
        .click(Selector('#txtMaestroProductos_Clase div').withText('no clase').nth(1))
        .typeText(Selector('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input'),'01')
        .wait(2000)
        .click(Selector('[data-bind="dxControlsDescendantBindings: true"] div').withText('01 - SOFTWARE').nth(8))
        .click(Selector('#txtMaestroProductos_Tipo div').withText('GENERAL').nth(1))
        .typeText(Selector('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input'),'01')
        .wait(2000)
        .click(Selector('[data-bind="dxControlsDescendantBindings: true"] div').withText('01 - LICENCIAMIENTO').nth(8))
        .click(Selector('#txtMaestroProductos_Unidad div').withText('Unidad').nth(1))
        .typeText(Selector('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input'),'unidad')
        .wait(2000)
        .click(Selector('[data-bind="dxControlsDescendantBindings: true"] div').withText('Und - Unidad').nth(8))
        .click(Selector('#txtMaestroProductos_UnidadCompra div').withText('Unidad').nth(1))
        .typeText(Selector('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input'),'unidad')
        .wait(2000)
        .click(Selector('[data-bind="dxControlsDescendantBindings: true"] div').withText('Und - Unidad').nth(8))
        .click(Selector('#txtMaestroProductos_TarifaIva div').withText('EXCLUIDA').nth(1))
        .typeText(Selector('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input'),'1')
        .wait(2000)
        .click(Selector('[data-bind="dxControlsDescendantBindings: true"] div').withText('1 - EXENTO').nth(8))
        .click(Selector('#txtMaestroProductos_TarifasRteFte div').withText('sin retencion').nth(1))
        .typeText(Selector('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input'),'1')
        .wait(2000)
        .click(Selector('[data-bind="dxControlsDescendantBindings: true"] div').withText('1 - Compras').nth(8))
        .click(Selector('#txtMaestroProductos_Moneda div').withText('No Moneda').nth(1))
        .typeText(Selector('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input'),'01')
        .wait(2000)
        .click(Selector('[data-bind="dxControlsDescendantBindings: true"] div').withText('01 - PESO').nth(8))
        .click(Selector('#txtMaestroProductos_Proveedor div').withText('General General').nth(1))
        .typeText(Selector('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input'),'811021438')
        .wait(2000)
        .click(Selector('[data-bind="dxControlsDescendantBindings: true"] div').withText('811021438 - HGI S.A.S - HGI S.A.S').nth(8))

        .click(Selector('#txtMaestroProductos_TarifasImpuesto1 div').withText('No Impuesto').nth(1))
        .click(Selector('[data-bind="dxControlsDescendantBindings: true"] div').withText('01 - No Aplica').nth(8))

        .click(Selector('#txtMaestroProductos_TarifasImpuesto2 div').withText('No Impuesto').nth(1))
        .click(Selector('[data-bind="dxControlsDescendantBindings: true"] div').withText('0 - No Impuesto').nth(8))
        .typeText('#txtMaestroProductos_EAN .dx-texteditor-input', '!"#$%&')
        .typeText('#txtMaestroProductos_CodigoAlterno .dx-texteditor-input', 'CodigoAlterno')
        .typeText('#txtMaestroProductos_Orden .dx-texteditor-input' , 'Orden')

        .typeText('#txtMaestroProductos_PrecioVenta .dx-texteditor-input', '1')
        .typeText('#txtMaestroProductos_PrecioVenta2 .dx-texteditor-input', '2')
        .typeText('#txtMaestroProductos_PrecioVenta3 .dx-texteditor-input', '3')
        .typeText('#txtMaestroProductos_PrecioVenta4 .dx-texteditor-input', '4')
        .typeText('#txtMaestroProductos_PrecioVenta5 .dx-texteditor-input', '5')
        .typeText('#txtMaestroProductos_PrecioVenta6 .dx-texteditor-input', '6')
        .typeText('#txtMaestroProductos_PrecioVenta7 .dx-texteditor-input', '7')
        .typeText('#txtMaestroProductos_PrecioVenta8 .dx-texteditor-input', '8')

        .typeText('#txtMaestroProductos_ImpConsumo .dx-texteditor-input', '12')
        .typeText('#txtMaestroProductos_PrecioCompra .dx-texteditor-input', '21')
        .click(Selector('#txtMaestroProductos_Captura div').withText('Cantidad').nth(1))
        .click(Selector('[data-bind="dxControlsDescendantBindings: true"] div').withText('0 - Cantidad').nth(8))
        .click(Selector('#txtMaestroProductos_AIU div').withText('Ninguno').nth(1))
        .click(Selector('[data-bind="dxControlsDescendantBindings: true"] div').withText('1 - AIU').nth(8))

        .typeText('#txtMaestroProductos_Descuento1 .dx-texteditor-input', '10')
        .typeText('#txtMaestroProductos_Descuento2 .dx-texteditor-input', '20')
        .typeText('#txtMaestroProductos_Descuento3 .dx-texteditor-input', '30')
        .typeText('#txtMaestroProductos_Descuento4 .dx-texteditor-input', '40')

        .click('#txtMaestroProductos_Kardex .dx-checkbox-icon')
        .click('#txtMaestroProductos_Movil .dx-checkbox-icon')
        .click('#txtMaestroProductos_Vigente .dx-checkbox-icon')
        .click('#txtMaestroProductos_ManejaLote .dx-checkbox-icon')
        .click('#txtMaestroProductos_ImpPlastico .dx-checkbox-icon')
        .click('#txtMaestroProductos_Excluido .dx-checkbox-icon')

        .click('#Tab_Maestro_Productos_Presentacion_link')
        .wait(2000)
        .typeText('#txtProductos_IntPeso .dx-texteditor-input', '50')

        .click(Selector('#BtnGuardarProducto span').withText('Guardar'))
        .wait(2000);
    await cerrarPestana(t);
    await abrirMaestros(t, 'PRODUCTOS');
    await t
        .typeText(Selector('#gridProductos .dx-texteditor-input'), CODIGO)
        .wait(2000)
    //Se valida la creación del producto
        .expect(Selector('td').withText(CODIGO).exists).ok()
    //Se edita el Producto
        .wait(1000)
        .click(Selector('#gridProductos [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1))
        .click(Selector('#txtMaestroProductos_TarifasImpuesto1 div'))
        .click(Selector('div').withText('0 - No Impuesto').nth(9))
        .click(Selector('#txtMaestroProductos_TarifasImpuesto2 div'))
        .click(Selector('div').withText('0 - No Impuesto').nth(19))
        .click(Selector('#BtnGuardarProducto div').withText('Guardar'));
    await cerrarPestana(t);
    await abrirMaestros(t, 'PRODUCTOS');
    await t
    //Se elimina el Producto
        .typeText('#gridProductos .dx-texteditor-input', CODIGO)
        .wait(2000);
    await eliminarRegistroDesdeGrid(t, '#gridProductos');;
    await cerrarPestana(t);
    await cerrarSesion(t);

}

fixture `Prueba - Test Happgi`
    .page(testHappgiPosConfig.pagina);

test('Prueba CRUD Productos - Test Happgi', async t => {
    await ejecutarPruebaProductos(t, testHappgiPosConfig, ingresarAplicacion);
});

fixture `Prueba - MiHappgi`
    .page(miHappgiPosConfig.pagina);

test('Prueba CRUD Productos - MiHappgi', async t => {
    await ejecutarPruebaProductos(t, miHappgiPosConfig, ingresarAplicacionMiHappgi);
});
