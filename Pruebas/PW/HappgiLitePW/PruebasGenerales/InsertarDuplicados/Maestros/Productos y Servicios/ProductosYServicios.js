import {
    test,
    expect,
    abrirMaestros,
    cerrarSesion,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    seleccionarOpcion,
    cerrarPestana,
    escribir
} from '../../../../../../../Funciones/HelpersHappgiPW.js';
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

async function ejecutarPrueba(page, config, ingresar) {
    await ingresar(page, config);
    ///PRUEBA CLASES
    //Se ingresa al maestro de Clases

    await abrirMaestros(page, 'CLASES');
    await page.locator('#gridClases .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#txtStrIdClase .dx-texteditor-input'), CODIGO_CERO, {
        reemplazar: false
    });

    await page.waitForTimeout(100);
    await page.locator('#txtClase_Descripcion .dx-texteditor-input').first().click();

    await escribir(page.locator('#txtClase_Descripcion .dx-texteditor-input'), DESCRIPCION_CLASE, {
        reemplazar: false
    });

    await page.locator('#txtClases_IntTipo .dx-lookup-field').first().click();
    await seleccionarOpcion(page, TIPO_PRODUCTOS);

    await page
        .locator('#BtnActualizarClases span')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    let mensaje = page.locator('#swal2-content').first().innerText();

    await expect(
        mensaje,
        'El sistema no está mostrando el mensaje prestablecido para cuando se inserta un duplicado'
    ).toContain('Ya existe un registro');

    await page
        .locator('button')
        .filter({
            hasText: 'Aceptar'
        })
        .filter({
            visible: true
        })
        .nth(0)
        .click();

    ///PRUEBA GRUPOS
    ///Se ingresa al maestro de Grupos

    await cerrarPestana(page);
    await abrirMaestros(page, 'GRUPOS');

    //Se procede a crear el Grupo
    await page.locator('#gridGrupos .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#txtStrIdGrupo'), CODIGO_CERO, {
        reemplazar: false
    });

    await page.waitForTimeout(100);

    await escribir(page.locator('#txtGrupo_Descripcion .dx-texteditor-input'), DESCRIPCION_GRUPO, {
        reemplazar: false
    });

    await page
        .locator('#BtnGuardarGrupos div')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    mensaje = page.locator('#swal2-content').first().innerText();

    await expect(
        mensaje,
        'El sistema no está mostrando el mensaje prestablecido para cuando se inserta un duplicado'
    ).toContain('Ya existe un registro');

    await page
        .locator('button')
        .filter({
            hasText: 'Aceptar'
        })
        .filter({
            visible: true
        })
        .nth(0)
        .click();

    ///PRUEBA LINEAS
    //Se ingresa al maestro de líneas

    await cerrarPestana(page);
    await abrirMaestros(page, 'LINEAS');

    //Se procede a crear la línea
    await page.locator('#gridLineas .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#txtStrIdLinea'), CODIGO_CERO, {
        reemplazar: false
    });

    await page.waitForTimeout(100);

    await escribir(page.locator('#txtLineas_Descripcion .dx-texteditor-input'), DESCRIPCION_LINEA, {
        reemplazar: false
    });

    await page
        .locator('#BtnGuardarLinea div')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    mensaje = page.locator('#swal2-content').first().innerText();

    await expect(
        mensaje,
        'El sistema no está mostrando el mensaje prestablecido para cuando se inserta un duplicado'
    ).toContain('Ya existe un registro');

    await page
        .locator('button')
        .filter({
            hasText: 'Aceptar'
        })
        .filter({
            visible: true
        })
        .nth(0)
        .click();

    //PRUEBA TIPOS
    //Se ingresa al maestro de Tipos

    await cerrarPestana(page);
    await abrirMaestros(page, 'TIPOS');
    await page.locator('#gridTipos .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#txtStrIdTipo'), CODIGO_CERO, {
        reemplazar: false
    });

    await page.waitForTimeout(100);

    await escribir(page.locator('#txtTipo_Descripcion .dx-texteditor-input'), DESCRIPCION_TIPO, {
        reemplazar: false
    });

    await page
        .locator('#BtnGuardarTipo span')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    //.click(Selector('#txtMaestroTipo_Concepto .dx-lookup-field'))
    //El sistema permite la creación de un Tipo sin tener un concepto asociado
    mensaje = page.locator('#swal2-content').first().innerText();

    await expect(
        mensaje,
        'El sistema no está mostrando el mensaje prestablecido para cuando se inserta un duplicado'
    ).toContain('Ya existe un registro');

    await page
        .locator('button')
        .filter({
            hasText: 'Aceptar'
        })
        .filter({
            visible: true
        })
        .nth(0)
        .click();

    //PRUEBA PRODUCTOS
    //Se ingresa al maestro de productos

    await cerrarPestana(page);
    await abrirMaestros(page, 'PRODUCTOS');
    await page.locator('#gridProductos .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#txtStrIdProducto'), CODIGO_CERO, {
        reemplazar: false
    });

    await page.waitForTimeout(100);

    await escribir(page.locator('#txtProducto_Descripcion .dx-texteditor-input'), DESCRIPCION_PRODUCTO, {
        reemplazar: false
    });

    await escribir(page.locator('#txtMaestroProductos_PrecioVenta .dx-texteditor-input'), PRECIO_VENTA_1, {
        reemplazar: false
    });

    await escribir(page.locator('#txtMaestroProductos_PrecioVenta2 .dx-texteditor-input'), PRECIO_VENTA_2, {
        reemplazar: false
    });

    await escribir(page.locator('#txtMaestroProductos_PrecioVenta3 .dx-texteditor-input'), PRECIO_VENTA_3, {
        reemplazar: false
    });

    await escribir(page.locator('#txtMaestroProductos_PrecioVenta4 .dx-texteditor-input'), PRECIO_VENTA_4, {
        reemplazar: false
    });

    await escribir(page.locator('#txtMaestroProductos_PrecioVenta5 .dx-texteditor-input'), PRECIO_VENTA_5, {
        reemplazar: false
    });

    await escribir(page.locator('#txtMaestroProductos_PrecioVenta6 .dx-texteditor-input'), PRECIO_VENTA_6, {
        reemplazar: false
    });

    await escribir(page.locator('#txtMaestroProductos_PrecioVenta7 .dx-texteditor-input'), PRECIO_VENTA_7, {
        reemplazar: false
    });

    await escribir(page.locator('#txtMaestroProductos_PrecioVenta8 .dx-texteditor-input'), PRECIO_VENTA_8, {
        reemplazar: false
    });

    await escribir(page.locator('#txtMaestroProductos_ImpConsumo .dx-texteditor-input'), IMP_CONSUMO, {
        reemplazar: false
    });

    await escribir(page.locator('#txtMaestroProductos_PrecioCompra .dx-texteditor-input'), PRECIO_COMPRA, {
        reemplazar: false
    });

    await page
        .locator('#txtMaestroProductos_AIU div')
        .filter({
            hasText: 'Ninguno'
        })
        .nth(1)
        .click();

    await seleccionarOpcion(page, AIU);
    await page.locator('#txtMaestroProductos_Vigente .dx-checkbox-icon').first().click();

    await page
        .locator('#BtnGuardarProducto span')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    mensaje = page.locator('#swal2-content').first().innerText();

    await expect(
        mensaje,
        'El sistema no está mostrando el mensaje prestablecido para cuando se inserta un duplicado'
    ).toContain('Ya existe un registro');

    await page
        .locator('button')
        .filter({
            hasText: 'Aceptar'
        })
        .filter({
            visible: true
        })
        .nth(0)
        .click();

    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba Duplicados - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteAdminConfig.pagina);
    });

    test('Prueba Inserción Duplicados - PRODUCTOS Y SERVICIOS - Test HappgiLite', async ({ page }) => {
        await ejecutarPrueba(page, testHappgiLiteAdminConfig, ingresarAplicacion);
    });

    // fixture `Prueba Duplicados - MiHappgi`
    //     .page(miHappgiAdminConfig.pagina);

    // test('Prueba Inserción Duplicados - PRODUCTOS Y SERVICIOS - MiHappgi', async t => {
    //     await ejecutarPrueba(t, miHappgiAdminConfig, ingresarAplicacionMiHappgi);
    // });
});
