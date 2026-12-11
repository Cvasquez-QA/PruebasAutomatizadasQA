import {
    test,
    expect,
    abrirMaestros,
    cerrarPestana,
    cerrarSesion,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    escribir
} from '../../../../../../../Funciones/HelpersHappgiPW.js';
import { testHappgiPosConfig } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js';

async function ejecutarPruebaInserciNDuplicadosProductos(page, config, ingresar) {
    await ingresar(page, config);
    await abrirMaestros(page, 'CLASES');
    await page.locator('#gridClases .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#txtStrIdClase .dx-texteditor-input'), '0', {
        reemplazar: false
    });

    await page.waitForTimeout(100);
    await page.locator('#txtClase_Descripcion .dx-texteditor-input').first().click();

    await escribir(page.locator('#txtClase_Descripcion .dx-texteditor-input'), 'MiDescripcionClase', {
        reemplazar: false
    });

    await page.locator('#txtClases_IntTipo .dx-lookup-field').first().click();

    await page
        .locator('div')
        .filter({
            hasText: '2 - Productos'
        })
        .nth(9)
        .click();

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
        .first()
        .click();

    await cerrarPestana(page);
    await abrirMaestros(page, 'GRUPOS');
    await page.locator('#gridGrupos .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#txtStrIdGrupo'), '0', {
        reemplazar: false
    });

    await page.waitForTimeout(100);

    await escribir(page.locator('#txtGrupo_Descripcion .dx-texteditor-input'), 'MiDescripciónGrupo', {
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
        .first()
        .click();

    await cerrarPestana(page);
    await abrirMaestros(page, 'LINEAS');
    await page.locator('#gridLineas .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#txtStrIdLinea'), '0', {
        reemplazar: false
    });

    await page.waitForTimeout(100);

    await escribir(page.locator('#txtLineas_Descripcion .dx-texteditor-input'), 'MiDescripciónLinea', {
        reemplazar: false
    });

    await escribir(page.locator('#txtLineas_UVT .dx-texteditor-input'), '5000', {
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
        .first()
        .click();

    await cerrarPestana(page);
    await abrirMaestros(page, 'TIPOS');
    await page.locator('#gridTipos .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#txtStrIdTipo'), '0', {
        reemplazar: false
    });

    await page.waitForTimeout(100);

    await escribir(page.locator('#txtTipo_Descripcion .dx-texteditor-input'), 'MiDescripcionTipo', {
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
        .first()
        .click();

    await cerrarPestana(page);
    await abrirMaestros(page, 'PRODUCTOS');
    await page.locator('#gridProductos .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#txtStrIdProducto'), '0', {
        reemplazar: false
    });

    await page.waitForTimeout(100);

    await escribir(page.locator('#txtProducto_Descripcion .dx-texteditor-input'), 'MIDESCRIPCION', {
        reemplazar: false
    });

    await escribir(page.locator('#txtMaestroProductos_PrecioVenta .dx-texteditor-input'), '1', {
        reemplazar: false
    });

    await escribir(page.locator('#txtMaestroProductos_PrecioVenta2 .dx-texteditor-input'), '2', {
        reemplazar: false
    });

    await escribir(page.locator('#txtMaestroProductos_PrecioVenta3 .dx-texteditor-input'), '3', {
        reemplazar: false
    });

    await escribir(page.locator('#txtMaestroProductos_PrecioVenta4 .dx-texteditor-input'), '4', {
        reemplazar: false
    });

    await escribir(page.locator('#txtMaestroProductos_PrecioVenta5 .dx-texteditor-input'), '5', {
        reemplazar: false
    });

    await escribir(page.locator('#txtMaestroProductos_PrecioVenta6 .dx-texteditor-input'), '6', {
        reemplazar: false
    });

    await escribir(page.locator('#txtMaestroProductos_PrecioVenta7 .dx-texteditor-input'), '7', {
        reemplazar: false
    });

    await escribir(page.locator('#txtMaestroProductos_PrecioVenta8 .dx-texteditor-input'), '8', {
        reemplazar: false
    });

    await escribir(page.locator('#txtMaestroProductos_ImpConsumo .dx-texteditor-input'), '12', {
        reemplazar: false
    });

    await escribir(page.locator('#txtMaestroProductos_PrecioCompra .dx-texteditor-input'), '21', {
        reemplazar: false
    });

    await page
        .locator('#txtMaestroProductos_AIU div')
        .filter({
            hasText: 'Ninguno'
        })
        .nth(1)
        .click();

    await page
        .locator('div')
        .filter({
            hasText: 'Imprevistos'
        })
        .nth(9)
        .click();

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
        .first()
        .click();

    await page.locator('#TabsMenu .dx-icon.dx-icon-close').first().click();
    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba - Test Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiPosConfig.pagina);
    });

    test('Prueba Inserción Duplicados - PRODUCTOS Y SERVICIOS - Test Happgi', async ({ page }) => {
        await ejecutarPruebaInserciNDuplicadosProductos(page, testHappgiPosConfig, ingresarAplicacion);
    });
});

test.describe('Prueba - MiHappgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiPosConfig.pagina);
    });

    test('Prueba Inserción Duplicados - PRODUCTOS Y SERVICIOS - MiHappgi', async ({ page }) => {
        await ejecutarPruebaInserciNDuplicadosProductos(page, miHappgiPosConfig, ingresarAplicacionMiHappgi);
    });
});
