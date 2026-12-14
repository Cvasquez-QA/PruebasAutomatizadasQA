import {
    test,
    expect,
    abrirMaestros,
    cerrarPestana,
    cerrarSesion,
    eliminarRegistroSiExiste,
    ingresarAplicacion,
    eliminarRegistroDesdeGrid,
    ingresarAplicacionMiHappgi,
    escribir
} from '../../../../../../Funciones/HelpersHappgiPW.js';
import { testHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

const CODIGO = '141516';

async function ejecutarPruebaProductos(page, config, ingresar) {
    await ingresar(page, config);
    await abrirMaestros(page, 'PRODUCTOS');
    //Se valida si está creado el registro y en caso de que si, lo elimina;
    await eliminarRegistroSiExiste(page, '#gridProductos', CODIGO);
    await page.locator('#gridProductos .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#txtStrIdProducto'), CODIGO, {
        reemplazar: false
    });

    await escribir(page.locator('#txtProducto_Descripcion .dx-texteditor-input'), 'MIDESCRIPCION', {
        reemplazar: false
    });

    await page
        .locator('#txtProductos_StrLinea div')
        .filter({
            hasText: 'GENERAL'
        })
        .nth(1)
        .click();

    await escribir(page.locator('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input'), '01', {
        reemplazar: false
    });

    await page.waitForTimeout(2000);

    await page
        .locator('[data-bind="dxControlsDescendantBindings: true"] div')
        .filter({
            hasText: '01 - ON PREMISE'
        })
        .nth(8)
        .click();

    await page
        .locator('#txtProductos_StrGrupo div')
        .filter({
            hasText: 'GENERAL'
        })
        .nth(1)
        .click();

    await escribir(page.locator('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input'), '01', {
        reemplazar: false
    });

    await page.waitForTimeout(2000);

    await page
        .locator('[data-bind="dxControlsDescendantBindings: true"] div')
        .filter({
            hasText: '01 - ADMINISTRATIVO'
        })
        .nth(8)
        .click();

    await page
        .locator('#txtMaestroProductos_Clase div')
        .filter({
            hasText: 'no clase'
        })
        .nth(1)
        .click();

    await escribir(page.locator('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input'), '01', {
        reemplazar: false
    });

    await page.waitForTimeout(2000);

    await page
        .locator('[data-bind="dxControlsDescendantBindings: true"] div')
        .filter({
            hasText: '01 - SOFTWARE'
        })
        .nth(8)
        .click();

    await page
        .locator('#txtMaestroProductos_Tipo div')
        .filter({
            hasText: 'GENERAL'
        })
        .nth(1)
        .click();

    await escribir(page.locator('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input'), '01', {
        reemplazar: false
    });

    await page.waitForTimeout(2000);

    await page
        .locator('[data-bind="dxControlsDescendantBindings: true"] div')
        .filter({
            hasText: '01 - LICENCIAMIENTO'
        })
        .nth(8)
        .click();

    await page
        .locator('#txtMaestroProductos_Unidad div')
        .filter({
            hasText: 'Unidad'
        })
        .nth(1)
        .click();

    await escribir(page.locator('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input'), 'unidad', {
        reemplazar: false
    });

    await page.waitForTimeout(2000);

    await page
        .locator('[data-bind="dxControlsDescendantBindings: true"] div')
        .filter({
            hasText: 'Und - Unidad'
        })
        .nth(8)
        .click();

    await page
        .locator('#txtMaestroProductos_UnidadCompra div')
        .filter({
            hasText: 'Unidad'
        })
        .nth(1)
        .click();

    await escribir(page.locator('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input'), 'unidad', {
        reemplazar: false
    });

    await page.waitForTimeout(2000);

    await page
        .locator('[data-bind="dxControlsDescendantBindings: true"] div')
        .filter({
            hasText: 'Und - Unidad'
        })
        .nth(8)
        .click();

    await page
        .locator('#txtMaestroProductos_TarifaIva div')
        .filter({
            hasText: 'EXCLUIDA'
        })
        .nth(1)
        .click();

    await escribir(page.locator('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input'), '1', {
        reemplazar: false
    });

    await page.waitForTimeout(2000);

    await page
        .locator('[data-bind="dxControlsDescendantBindings: true"] div')
        .filter({
            hasText: '1 - EXENTO'
        })
        .nth(8)
        .click();

    await page
        .locator('#txtMaestroProductos_TarifasRteFte div')
        .filter({
            hasText: 'sin retencion'
        })
        .nth(1)
        .click();

    await escribir(page.locator('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input'), '1', {
        reemplazar: false
    });

    await page.waitForTimeout(2000);

    await page
        .locator('[data-bind="dxControlsDescendantBindings: true"] div')
        .filter({
            hasText: '1 - Compras'
        })
        .nth(8)
        .click();

    await page
        .locator('#txtMaestroProductos_Moneda div')
        .filter({
            hasText: 'No Moneda'
        })
        .nth(1)
        .click();

    await escribir(page.locator('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input'), '01', {
        reemplazar: false
    });

    await page.waitForTimeout(2000);

    await page
        .locator('[data-bind="dxControlsDescendantBindings: true"] div')
        .filter({
            hasText: '01 - PESO'
        })
        .nth(8)
        .click();

    await page
        .locator('#txtMaestroProductos_Proveedor div')
        .filter({
            hasText: 'General General'
        })
        .nth(1)
        .click();

    await escribir(page.locator('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input'), '811021438', {
        reemplazar: false
    });

    await page.waitForTimeout(2000);

    await page
        .locator('[data-bind="dxControlsDescendantBindings: true"] div')
        .filter({
            hasText: '811021438 - HGI S.A.S - HGI S.A.S'
        })
        .nth(8)
        .click();

    await page
        .locator('#txtMaestroProductos_TarifasImpuesto1 div')
        .filter({
            hasText: 'No Impuesto'
        })
        .nth(1)
        .click();

    await page
        .locator('[data-bind="dxControlsDescendantBindings: true"] div')
        .filter({
            hasText: '01 - No Aplica'
        })
        .nth(8)
        .click();

    await page
        .locator('#txtMaestroProductos_TarifasImpuesto2 div')
        .filter({
            hasText: 'No Impuesto'
        })
        .nth(1)
        .click();

    await page
        .locator('[data-bind="dxControlsDescendantBindings: true"] div')
        .filter({
            hasText: '0 - No Impuesto'
        })
        .nth(8)
        .click();

    await escribir(page.locator('#txtMaestroProductos_EAN .dx-texteditor-input'), '!"#$%&', {
        reemplazar: false
    });

    await escribir(page.locator('#txtMaestroProductos_CodigoAlterno .dx-texteditor-input'), 'CodigoAlterno', {
        reemplazar: false
    });

    await escribir(page.locator('#txtMaestroProductos_Orden .dx-texteditor-input'), 'Orden', {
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
        .locator('#txtMaestroProductos_Captura div')
        .filter({
            hasText: 'Cantidad'
        })
        .nth(1)
        .click();

    await page
        .locator('[data-bind="dxControlsDescendantBindings: true"] div')
        .filter({
            hasText: '0 - Cantidad'
        })
        .nth(8)
        .click();

    await page
        .locator('#txtMaestroProductos_AIU div')
        .filter({
            hasText: 'Ninguno'
        })
        .nth(1)
        .click();

    await page
        .locator('[data-bind="dxControlsDescendantBindings: true"] div')
        .filter({
            hasText: '1 - AIU'
        })
        .nth(8)
        .click();

    await escribir(page.locator('#txtMaestroProductos_Descuento1 .dx-texteditor-input'), '10', {
        reemplazar: false
    });

    await escribir(page.locator('#txtMaestroProductos_Descuento2 .dx-texteditor-input'), '20', {
        reemplazar: false
    });

    await escribir(page.locator('#txtMaestroProductos_Descuento3 .dx-texteditor-input'), '30', {
        reemplazar: false
    });

    await escribir(page.locator('#txtMaestroProductos_Descuento4 .dx-texteditor-input'), '40', {
        reemplazar: false
    });

    await page.locator('#txtMaestroProductos_Kardex .dx-checkbox-icon').first().click();
    await page.locator('#txtMaestroProductos_Movil .dx-checkbox-icon').first().click();
    await page.locator('#txtMaestroProductos_Vigente .dx-checkbox-icon').first().click();
    await page.locator('#txtMaestroProductos_ManejaLote .dx-checkbox-icon').first().click();
    await page.locator('#txtMaestroProductos_ImpPlastico .dx-checkbox-icon').first().click();
    await page.locator('#txtMaestroProductos_Excluido .dx-checkbox-icon').first().click();
    await page.locator('#Tab_Maestro_Productos_Presentacion_link').first().click();
    await page.waitForTimeout(2000);

    await escribir(page.locator('#txtProductos_IntPeso .dx-texteditor-input'), '50', {
        reemplazar: false
    });

    await page
        .locator('#BtnGuardarProducto span')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);
    await cerrarPestana(page);
    await abrirMaestros(page, 'PRODUCTOS');

    await escribir(page.locator('#gridProductos .dx-texteditor-input'), CODIGO, {
        reemplazar: false
    });

    await page.waitForTimeout(2000);

    await expect(
        page
            .locator('td')
            .filter({
                hasText: CODIGO
            })
            .first()
    ).toBeAttached();

    await page.waitForTimeout(1000);

    await page.locator('#gridProductos [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1).click();

    await page.locator('#txtMaestroProductos_TarifasImpuesto1 div').first().click();

    await page
        .locator('div')
        .filter({
            hasText: '0 - No Impuesto'
        })
        .nth(9)
        .click();

    await page.locator('#txtMaestroProductos_TarifasImpuesto2 div').first().click();

    await page
        .locator('div')
        .filter({
            hasText: '0 - No Impuesto'
        })
        .nth(19)
        .click();

    await page
        .locator('#BtnGuardarProducto div')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await cerrarPestana(page);
    await abrirMaestros(page, 'PRODUCTOS');

    await escribir(page.locator('#gridProductos .dx-texteditor-input'), CODIGO, {
        reemplazar: false
    });

    await page.waitForTimeout(2000);
    await eliminarRegistroDesdeGrid(page, '#gridProductos');
    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba - Test Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiPosConfig.pagina);
    });

    test('Prueba CRUD Productos - Test Happgi', async ({ page }) => {
        await ejecutarPruebaProductos(page, testHappgiPosConfig, ingresarAplicacion);
    });
});

test.describe('Prueba - MiHappgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiPosConfig.pagina);
    });

    test('Prueba CRUD Productos - MiHappgi', async ({ page }) => {
        await ejecutarPruebaProductos(page, miHappgiPosConfig, ingresarAplicacionMiHappgi);
    });
});
