import {
    test,
    expect,
    seleccionarOpcion,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    abrirMaestros,
    eliminarRegistroSiExiste,
    cerrarSesion,
    cerrarPestana,
    eliminarRegistroDesdeGrid,
    escribir
} from '../../../../../../Funciones/HelpersHappgiPW.js';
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

async function ejecutarPrueba(page, config, ingresar) {
    await ingresar(page, config);
    await abrirMaestros(page, 'PRODUCTOS');
    await eliminarRegistroSiExiste(page, '#gridProductos', CODIGO);
    await page.locator('#gridProductos .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#txtStrIdProducto'), CODIGO, {
        reemplazar: false
    });

    await escribir(page.locator('#txtProducto_Descripcion .dx-texteditor-input'), DESCRIPCION, {
        reemplazar: false
    });

    await escribir(page.locator('#txtMaestroProductos_PrecioVenta .dx-texteditor-input'), PRECIO_VENTA, {
        reemplazar: false
    });

    await escribir(page.locator('#txtMaestroProductos_PrecioVenta2 .dx-texteditor-input'), PRECIO_VENTA2, {
        reemplazar: false
    });

    await escribir(page.locator('#txtMaestroProductos_PrecioVenta3 .dx-texteditor-input'), PRECIO_VENTA3, {
        reemplazar: false
    });

    await escribir(page.locator('#txtMaestroProductos_PrecioVenta4 .dx-texteditor-input'), PRECIO_VENTA4, {
        reemplazar: false
    });

    await escribir(page.locator('#txtMaestroProductos_PrecioVenta5 .dx-texteditor-input'), PRECIO_VENTA5, {
        reemplazar: false
    });

    await escribir(page.locator('#txtMaestroProductos_PrecioVenta6 .dx-texteditor-input'), PRECIO_VENTA6, {
        reemplazar: false
    });

    await escribir(page.locator('#txtMaestroProductos_PrecioVenta7 .dx-texteditor-input'), PRECIO_VENTA7, {
        reemplazar: false
    });

    await escribir(page.locator('#txtMaestroProductos_PrecioVenta8 .dx-texteditor-input'), PRECIO_VENTA8, {
        reemplazar: false
    });

    await page.locator('#txtMaestroProductos_Kardex .dx-checkbox-icon').first().click();
    await page.locator('#txtMaestroProductos_Vigente .dx-checkbox-icon').first().click();
    await page.locator('#txtMaestroProductos_ImpPlastico .dx-checkbox-icon').first().click();
    await page.locator('#txtMaestroProductos_Excluido .dx-checkbox-icon').first().click();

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
    await seleccionarOpcion(page, TARIFA_IMPUESTO);
    await page.locator('#txtMaestroProductos_TarifasImpuesto2 div').first().click();
    await seleccionarOpcion(page, TARIFA_IMPUESTO);

    await page
        .locator('#BtnGuardarProducto div')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(3000);
    await page.waitForTimeout(2000);
    await eliminarRegistroDesdeGrid(page, '#gridProductos');
    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba Productos - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteAdminConfig.pagina);
    });

    test('Prueba CRUD Productos testhappgilite - Test HappgiLite', async ({ page }) => {
        await ejecutarPrueba(page, testHappgiLiteAdminConfig, ingresarAplicacion);
    });

    // fixture `Prueba Productos - MiHappgi`
    //     .page(miHappgiAdminConfig.pagina);

    // test('Prueba CRUD Productos testhappgilite - MiHappgi', async t => {
    //     await ejecutarPrueba(t, miHappgiAdminConfig, ingresarAplicacionMiHappgi);
    // });
});
