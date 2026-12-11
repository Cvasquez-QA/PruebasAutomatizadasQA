import {
    test,
    expect,
    abrirMovimientoPos,
    cerrarPestana,
    cerrarSesion,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    escribir,
    esVisible
} from '../../../../../../Funciones/HelpersHappgiPW.js';
import { testHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

const TX_PV = '0101 - PRUEBA FACTURA PV';
const FILTRO_TERCERO = 'hgi';
const PRODUCTO = '010203';

async function ejecutarPruebaPuntoDeVentaTemporal(page, config, ingresar) {
    await ingresar(page, config);
    await abrirMovimientoPos(page, 'PUNTO DE VENTA');
    await page.waitForTimeout(2000);
    await page.locator('#modalPuntoDeVenta_Caja .dx-lookup-field').first().click();

    await page
        .locator('[data-bind="dxControlsDescendantBindings: true"] div')
        .filter({
            hasText: config.caja
        })
        .nth(8)
        .click();

    await page
        .locator('#PuntoDeVenta_ModalSeleccionarCaja_BtnIngresar span')
        .filter({
            hasText: 'Ingresar'
        })
        .first()
        .click();

    await page.waitForTimeout(6000);

    const button = page.locator('#PuntoDeVenta_BtnEliminarDocumento span');
    if (await esVisible(button)) {
        await page
            .locator('#PuntoDeVenta_BtnEliminarDocumento span')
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
    }

    await page.locator('#PuntoDeVenta_Transaccion .dx-lookup-field').first().click();

    await page
        .locator('.dx-item.dx-list-item div')
        .filter({
            hasText: TX_PV
        })
        .first()
        .click();

    await page.locator('#PuntoDeVenta_BtnGuardarDocumento .dx-icon.dx-icon-save').first().click();
    await page.waitForTimeout(1500);
    await page.locator('#PuntoDeVenta_Tercero div').first().click();

    await escribir(page.locator('[data-bind="dxControlsDescendantBindings: true"] div'), FILTRO_TERCERO, {
        reemplazar: false
    });

    await page
        .locator('#PuntoDeVenta_BtnGuardarDocumento span')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(3000);

    await escribir(page.locator('#txtPuntoDeVenta_Detalle_Producto_cursor_1'), PRODUCTO, {
        reemplazar: false
    });

    await page.waitForTimeout(1500);
    await page.keyboard.press('Enter');
    await page.locator('.dx-icon.dx-icon-check').first().click();
    await page.waitForTimeout(4000);

    await page
        .locator('#PuntoDeVenta_BtnGuardarDocumento span')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(3000);
    await page.locator('#PuntoDeVenta_BtnPago span').first().click();

    var stringValue = page.locator('#PuntoDeVenta_ModalPagoDocumento_PagoTotal .dx-texteditor-input');
    var strPrecio = await stringValue.first().inputValue();
    var precioLimpio = strPrecio.replace(/\./g, '');
    await page.waitForTimeout(4000);

    await escribir(page.locator('#txtPuntoDeVentaPagoPos_Detalle_Valor_cursor_1'), precioLimpio, {
        reemplazar: false
    });

    await page.keyboard.press('Enter');
    await page.waitForTimeout(2000);

    await page
        .locator('#PuntoDeVenta_ModalPagoDocumento_BtnAceptar span')
        .filter({
            hasText: 'Finalizar'
        })
        .first()
        .click();

    await page.waitForTimeout(8000);
    await page.locator('#PuntoDeVenta_BtnSalirFullPantalla .dx-icon.dx-icon-fullscreen').first().click();
    await page.waitForTimeout(2000);

    await page
        .locator('#PuntoDeVenta_BtnSalir div')
        .filter({
            hasText: 'Salir'
        })
        .first()
        .click();

    await page.waitForTimeout(3000);
    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba Punto de Venta - Test Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiPosConfig.pagina);
    });

    test('Prueba CRUD Punto de venta Temporal - Test Happgi', async ({ page }) => {
        await ejecutarPruebaPuntoDeVentaTemporal(page, testHappgiPosConfig, ingresarAplicacion);
    });
});

test.describe('Prueba Punto de Venta - MiHappgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiPosConfig.pagina);
    });

    test('Prueba CRUD Punto de venta Temporal - MiHappgi', async ({ page }) => {
        await ejecutarPruebaPuntoDeVentaTemporal(page, miHappgiPosConfig, ingresarAplicacionMiHappgi);
    });
});
