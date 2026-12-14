import { Selector } from 'testcafe';
import {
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
import { testHappgiLiteAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

const CODIGO = '141516';
const DESCRIPCION = 'MIDESCRIPCION';
const PRECIO_VENTA = '1000';
const PRECIO_VENTA2 = '2000';
const PRECIO_VENTA3 = '3000';
const PRECIO_VENTA4 = '4000';
const PRECIO_VENTA5 = '5000';
const PRECIO_VENTA6 = '6000';
const PRECIO_VENTA7 = '7000';
const PRECIO_VENTA8 = '8000';
const TARIFA_IMPUESTO = '0 - No Impuesto';

async function ejecutarPrueba(t, config, ingresar) {
    await ingresar(t, config);
        await abrirMaestros(t, 'PRODUCTOS');
        await eliminarRegistroSiExiste(t, '#gridProductos', CODIGO);
        await t
            .click(Selector('#gridProductos .dx-icon.dx-icon-add'))
            .typeText('#txtStrIdProducto', CODIGO)
            .typeText('#txtProducto_Descripcion .dx-texteditor-input', DESCRIPCION)
            .typeText('#txtMaestroProductos_PrecioVenta .dx-texteditor-input', PRECIO_VENTA)
            .typeText('#txtMaestroProductos_PrecioVenta2 .dx-texteditor-input', PRECIO_VENTA2)
            .typeText('#txtMaestroProductos_PrecioVenta3 .dx-texteditor-input', PRECIO_VENTA3)
            .typeText('#txtMaestroProductos_PrecioVenta4 .dx-texteditor-input', PRECIO_VENTA4)
            .typeText('#txtMaestroProductos_PrecioVenta5 .dx-texteditor-input', PRECIO_VENTA5)
            .typeText('#txtMaestroProductos_PrecioVenta6 .dx-texteditor-input', PRECIO_VENTA6)
            .typeText('#txtMaestroProductos_PrecioVenta7 .dx-texteditor-input', PRECIO_VENTA7)
            .typeText('#txtMaestroProductos_PrecioVenta8 .dx-texteditor-input', PRECIO_VENTA8)
            .click('#txtMaestroProductos_Kardex .dx-checkbox-icon')
            .click('#txtMaestroProductos_Vigente .dx-checkbox-icon')
            .click('#txtMaestroProductos_ImpPlastico .dx-checkbox-icon')
            .click('#txtMaestroProductos_Excluido .dx-checkbox-icon')
            .click(Selector('#BtnGuardarProducto span').withText('Guardar'))
            .wait(2000);
    
        await cerrarPestana(t);
        await abrirMaestros(t, 'PRODUCTOS');
        await t
            .typeText(Selector('#gridProductos .dx-texteditor-input'), CODIGO)
            .wait(2000)
            .expect(Selector('td').withText(CODIGO).exists).ok()
            .wait(1000)
            .click(Selector('#gridProductos [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1))
            .click(Selector('#txtMaestroProductos_TarifasImpuesto1 div'))
            ;
    await seleccionarOpcion(t, TARIFA_IMPUESTO);
    await t
            .click(Selector('#txtMaestroProductos_TarifasImpuesto2 div'))
            ;
    await seleccionarOpcion(t, TARIFA_IMPUESTO);
    await t
            .click(Selector('#BtnGuardarProducto div').withText('Guardar'))
            .wait(3000)
            .wait(2000);
        await eliminarRegistroDesdeGrid(t, '#gridProductos');
        await cerrarPestana(t);
        await cerrarSesion(t);
}

fixture `Prueba Productos - Test HappgiLite`
    .page(testHappgiLiteAdminConfig.pagina);

test('Prueba CRUD Productos testhappgi - Test HappgiLite', async t => {
    await ejecutarPrueba(t, testHappgiLiteAdminConfig, ingresarAplicacion);
});

// fixture `Prueba Productos - MiHappgi`
//     .page(miHappgiAdminConfig.pagina);

// test('Prueba CRUD Productos testhappgi - MiHappgi', async t => {
//     await ejecutarPrueba(t, miHappgiAdminConfig, ingresarAplicacionMiHappgi);
// });
