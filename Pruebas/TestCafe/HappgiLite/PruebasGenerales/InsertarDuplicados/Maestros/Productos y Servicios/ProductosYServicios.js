import { Selector } from 'testcafe';
import {
    abrirMaestros,
    cerrarSesion,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    seleccionarOpcion,
    cerrarPestana,
} from '../../../../../../../Funciones/HelpersHappgi.js';
import { miHappgiAdminConfig } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiLiteAdminConfig } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js'; 

const CODIGO_CERO = '0';
const DESCRIPCION_CLASE = 'MiDescripcionClase';
const TIPO_PRODUCTOS = '2 - Productos';
const DESCRIPCION_GRUPO = 'MiDescripciónGrupo';
const DESCRIPCION_LINEA = 'MiDescripciónLinea';
const UVT = '5000';
const DESCRIPCION_TIPO = 'MiDescripcionTipo';
const DESCRIPCION_PRODUCTO = 'MIDESCRIPCION';
const PRECIO_VENTA_1 = '1';
const PRECIO_VENTA_2 = '2';
const PRECIO_VENTA_3 = '3';
const PRECIO_VENTA_4 = '4';
const PRECIO_VENTA_5 = '5';
const PRECIO_VENTA_6 = '6';
const PRECIO_VENTA_7 = '7';
const PRECIO_VENTA_8 = '8';
const IMP_CONSUMO = '12';
const PRECIO_COMPRA = '21';
const AIU = 'Imprevistos';

async function ejecutarPrueba(t, config, ingresar) {
    await ingresar(t, config);
            
        await abrirMaestros(t, 'PRODUCTOS');
        await t
            .click(Selector('#gridProductos .dx-icon.dx-icon-add'))
        //Se inicia inserción de producto
            .typeText('#txtStrIdProducto', CODIGO_CERO)  
            .wait(100)  
            .typeText('#txtProducto_Descripcion .dx-texteditor-input', DESCRIPCION_PRODUCTO)
            /*
            .click(Selector('#txtProductos_StrLinea div').withText('GENERAL').nth(1))
            ;
    await seleccionarOpcion(t, '01 - LINEA');
    await t
            .click(Selector('#txtProductos_StrGrupo div').withText('GENERAL').nth(1))
            ;
    await seleccionarOpcion(t, '01 - GRUPOS');
    await t
            .click(Selector('#txtMaestroProductos_Clase div').withText('GENERAL').nth(1))
            ;
    await seleccionarOpcion(t, '01 - PRODUCTOS GRAVADOS');
    await t
            .click(Selector('#txtMaestroProductos_Tipo div').withText('GENERAL').nth(1))
            ;
    await seleccionarOpcion(t, '0 - GENERAL');
    await t
            .click(Selector('#txtMaestroProductos_Unidad div').withText('Unidad').nth(1))
            ;
    await seleccionarOpcion(t, 'Und - Unidad');
    await t
            .click(Selector('#txtMaestroProductos_UnidadCompra div').withText('Unidad').nth(1))
            ;
    await seleccionarOpcion(t, '0 - GENERAL');
    await t
            .click(Selector('#txtMaestroProductos_TarifaIva div').withText('Sin Iva').nth(1))
            ;
    await seleccionarOpcion(t, '0 - Sin Iva');
    await t
            .click(Selector('#txtMaestroProductos_TarifasRteFte div').withText('GENERAL').nth(1))
            ;
    await seleccionarOpcion(t, '0 - GENERAL');
    await t
            .click(Selector('#txtMaestroProductos_TarifasImpuesto1 div').withText('No Impuesto').nth(1))
            ;
    await seleccionarOpcion(t, '0 - No Impuesto');
    await t
            .click(Selector('#txtMaestroProductos_TarifasImpuesto2 div').withText('No Impuesto').nth(1))
            ;
    await seleccionarOpcion(t, '1 - Impuesto al consumo');
    await t
            .typeText('#txtMaestroProductos_EAN .dx-texteditor-input', '!"#$%&')
            .click('#txtMaestroProductos_CodigoAlterno .dx-texteditor-input')
            .click('#txtMaestroProductos_Orden .dx-texteditor-input')
            */
            .typeText('#txtMaestroProductos_PrecioVenta .dx-texteditor-input', PRECIO_VENTA_1)
            .typeText('#txtMaestroProductos_PrecioVenta2 .dx-texteditor-input', PRECIO_VENTA_2)
            .typeText('#txtMaestroProductos_PrecioVenta3 .dx-texteditor-input', PRECIO_VENTA_3)
            .typeText('#txtMaestroProductos_PrecioVenta4 .dx-texteditor-input', PRECIO_VENTA_4)
            .typeText('#txtMaestroProductos_PrecioVenta5 .dx-texteditor-input', PRECIO_VENTA_5)
            .typeText('#txtMaestroProductos_PrecioVenta6 .dx-texteditor-input', PRECIO_VENTA_6)
            .typeText('#txtMaestroProductos_PrecioVenta7 .dx-texteditor-input', PRECIO_VENTA_7)
            .typeText('#txtMaestroProductos_PrecioVenta8 .dx-texteditor-input', PRECIO_VENTA_8)
            .typeText('#txtMaestroProductos_ImpConsumo .dx-texteditor-input', IMP_CONSUMO)
            .typeText('#txtMaestroProductos_PrecioCompra .dx-texteditor-input', PRECIO_COMPRA)
            .click(Selector('#txtMaestroProductos_AIU div').withText('Ninguno').nth(1))
            ;
    await seleccionarOpcion(t, AIU);
    await t
            .click('#txtMaestroProductos_Vigente .dx-checkbox-icon')
            .click(Selector('#BtnGuardarProducto span').withText('Guardar'))
            let mensaje= Selector('#swal2-content').innerText;
            await t
            .expect(mensaje).contains('Ya existe un registro','El sistema no está mostrando el mensaje prestablecido para cuando se inserta un duplicado')//Código '2025-72' Error inesperado al agregar la entidad.
            .click(Selector('button').withText('Aceptar').filterVisible().nth(0));
        await cerrarPestana(t);
        await cerrarSesion(t);
}

// Happgi Lite (8901) solo tiene en Maestros: Productos, Terceros, Actividades Eco, Ciudades, Tarifas de Iva, Maestro de Retención,
// Formas de Pago, Monedas, Unidades, Tarifas de Impuesto, Tarifas Aut. Retención, Empresas, Calendario y Transacciones
// (revisado en vivo el 14-dic-2026); se quitaron los maestros que no existen.
fixture `Prueba Duplicados - Test HappgiLite`
    .page(testHappgiLiteAdminConfig.pagina);

test('Prueba Inserción Duplicados - PRODUCTOS Y SERVICIOS - Test HappgiLite', async t => {
    await ejecutarPrueba(t, testHappgiLiteAdminConfig, ingresarAplicacion);
});

// fixture `Prueba Duplicados - MiHappgi`
//     .page(miHappgiAdminConfig.pagina);

// test('Prueba Inserción Duplicados - PRODUCTOS Y SERVICIOS - MiHappgi', async t => {
//     await ejecutarPrueba(t, miHappgiAdminConfig, ingresarAplicacionMiHappgi);
// });
