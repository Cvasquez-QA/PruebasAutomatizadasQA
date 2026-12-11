import {
    test,
    expect,
    abrirMaestros,
    cerrarPestana,
    cerrarSesion,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    escribir
} from '../../../../../../Funciones/HelpersHappgiPW.js';
import { testHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

async function ejecutarPruebaTomaFisicaYAjuste(page, config, ingresar) {
    await ingresar(page, config);
    await abrirMaestros(page, 'PRODUCTOS');
    await filtrarYEditarProducto(page);
    await filtrarSaldoBodega(page);

    const valorSaldoProducto = await obtenerSaldoProducto();

    await page.locator('#BtnGuardarProducto').first().click();
    await page.waitForTimeout(2000);
    await cerrarPestana(page);
    await abrirTomaFisica(page);

    await page.locator('#TomaFisica_Bodega .dx-lookup-field').first().click();

    await page
        .locator('.dx-item.dx-list-item')
        .filter({
            hasText: BODEGA
        })
        .first()
        .click();

    await page
        .locator('#BtnEliminarTF div')
        .filter({
            hasText: 'Eliminar'
        })
        .first()
        .click();

    await page
        .locator('button')
        .filter({
            hasText: 'Aceptar'
        })
        .first()
        .click();

    await page.locator('#txtTomaFisica_Detalle_Producto_1 .dx-button-content').first().click();

    await escribir(page.locator('#txtFiltroCodigo_'), PRODUCTO, {
        reemplazar: false
    });

    await page.waitForTimeout(2000);

    await page
        .locator('td')
        .filter({
            hasText: PRODUCTO
        })
        .first()
        .click();

    await page.keyboard.press('Enter');

    await ingresarValorFisicoTomaFisica(page, 1, VALOR_TOMA_FISICA);

    await escribir(page.locator('#txtTomaFisica_Detalle_Observaciones_1 .dx-texteditor-input'), 'PruebaObs', {
        reemplazar: false
    });

    await page.locator('#txtTomaFisica_Detalle_Boton_1 .dx-button-content').first().click();

    await page
        .locator('#BtnFinalizarTF span')
        .filter({
            hasText: 'Finalizar'
        })
        .first()
        .click();

    await expect(
        page
            .locator('.swal2-content div')
            .filter({
                hasText: 'Se ha ejecutado el proceso de toma física correcta'
            })
            .first()
    ).toBeAttached();

    await page
        .locator('button')
        .filter({
            hasText: 'Aceptar'
        })
        .first()
        .click();

    await cerrarPestana(page);
    await abrirDocumentos(page);

    await page.locator('#ListagridDocumentos .dx-icon.dx-icon-add').first().click();
    await page.locator('#Documento_Transaccion .dx-lookup-field').first().click();

    await seleccionarTransaccionAjuste(page, valorSaldoProducto);

    await page.locator('#Documento_Bodega .dx-lookup-field').first().click();

    await page
        .locator('.dx-item.dx-list-item')
        .filter({
            hasText: BODEGA
        })
        .first()
        .click();

    await page
        .locator('#BtnGuardarDocumento div')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page
        .locator('#BtnAjuste span')
        .filter({
            hasText: 'AJUSTE'
        })
        .first()
        .click();

    await page
        .locator('button')
        .filter({
            hasText: 'Aceptar'
        })
        .first()
        .click();

    await expect(
        page
            .locator('[class^="dx-overlay-content dx-toast-success dx-toast-conte"] div')
            .filter({
                hasText: 'Documento guardado con exito'
            })
            .first()
    ).toBeAttached();

    await cerrarPestana(page);
    await abrirMaestros(page, 'PRODUCTOS');
    await filtrarYEditarProducto(page);
    await filtrarSaldoBodega(page);

    const saldoFinal = await obtenerSaldoProducto();

    await expect(saldoFinal).toEqual(VALOR_TOMA_FISICA);
    await page.locator('#BtnGuardarProducto').first().click();
    await page.waitForTimeout(2000);
    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba Inventario Toma Fisica - Test Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiPosConfig.pagina);
    });

    test('Toma fisica y ajuste de inventario POS - Test Happgi', async ({ page }) => {
        await ejecutarPruebaTomaFisicaYAjuste(page, testHappgiPosConfig, ingresarAplicacion);
    });
});

test.describe('Prueba Inventario Toma Fisica - MiHappgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiPosConfig.pagina);
    });

    test('Toma fisica y ajuste de inventario POS - MiHappgi', async ({ page }) => {
        await ejecutarPruebaTomaFisicaYAjuste(page, miHappgiPosConfig, ingresarAplicacionMiHappgi);
    });
});
