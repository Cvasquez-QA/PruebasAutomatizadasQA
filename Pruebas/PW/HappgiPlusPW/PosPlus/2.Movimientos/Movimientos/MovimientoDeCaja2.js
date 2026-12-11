import {
    test,
    expect,
    cerrarPestana,
    cerrarSesion,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    entrarIframe,
    iframeTab,
    escribir,
    esVisible
} from '../../../../../../Funciones/HelpersHappgiPW.js';
import { testHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
const PRODUCTO = '010202';
const CAJA_TEXTO = '10 - Caja Automatizacion';

async function ejecutarPruebaValoresLuegoDeUn(page, config, ingresar) {
    await ingresar(page, config);

    await page
        .locator('a')
        .filter({
            hasText: 'Movimiento'
        })
        .first()
        .click();

    await page
        .locator('span')
        .filter({
            hasText: 'MOVIMIENTOS DE CAJA'
        })
        .first()
        .click();

    await page.waitForTimeout(10000);
    await entrarIframe(page, iframeTab(page));
    await page.waitForTimeout(1500);
    await page.locator('#txtMovimientosCaja_StrIdCaja .dx-lookup-field').first().click();

    await page
        .locator('[data-bind="dxControlsDescendantBindings: true"] div')
        .filter({
            hasText: CAJA_TEXTO
        })
        .nth(8)
        .click();

    await page.waitForTimeout(2000);

    const precioRetiros = parseInt(
        await page.locator('#PnlGridMovimientosCaja .text-danger.dx-texteditor-input').first().innerText()
    );
    const precioVentas = parseInt(
        await page.locator('#PnlGridMovimientosCaja .text-green.dx-texteditor-input').first().innerText()
    );
    const precioBase = parseInt(await page.locator('#PnlGridMovimientosCaja .dx-texteditor-input').nth(5).innerText());
    const precioSaldo = parseInt(await page.locator('#PnlGridMovimientosCaja .dx-texteditor-input').nth(8).innerText());

    await page.waitForTimeout(4000);
    await expect(precioSaldo).not.toEqual(0);
    await expect(precioSaldo, 'el calculo no es correcto').toEqual(precioBase + precioVentas + -precioRetiros);
    await cerrarPestana(page);

    await page
        .locator('a')
        .filter({
            hasText: 'Movimiento'
        })
        .first()
        .click();

    await page
        .locator('a')
        .filter({
            hasText: 'PUNTO DE VENTA'
        })
        .first()
        .click();

    await page.waitForTimeout(10000);
    await entrarIframe(page, iframeTab(page));
    await page.waitForTimeout(1500);
    await page.waitForTimeout(2000);
    await page.locator('#modalPuntoDeVenta_Caja .dx-lookup-field').first().click();

    await page
        .locator('[data-bind="dxControlsDescendantBindings: true"] div')
        .filter({
            hasText: CAJA_TEXTO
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
            .nth(1)
            .click();
    }

    await page.locator('#PuntoDeVenta_Transaccion .dx-lookup-field').first().click();

    await page
        .locator('.dx-item.dx-list-item div')
        .filter({
            hasText: '01PV - PRUEBA FACTURA PV'
        })
        .first()
        .click();

    await page.locator('#PuntoDeVenta_BtnGuardarDocumento .dx-icon.dx-icon-save').first().click();
    await page.waitForTimeout(1500);
    await page.locator('#PuntoDeVenta_Tercero div').first().click();

    await escribir(page.locator('[data-bind="dxControlsDescendantBindings: true"] div'), 'hgi', {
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

    const precioLimpio = (
        await page.locator('#PuntoDeVenta_ModalPagoDocumento_PagoTotal .dx-texteditor-input').first().inputValue()
    ).replace(/\./g, '');
    const precioDoc = parseInt(precioLimpio);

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

    await page
        .locator('a')
        .filter({
            hasText: 'Movimiento'
        })
        .first()
        .click();

    await page
        .locator('span')
        .filter({
            hasText: 'MOVIMIENTOS DE CAJA'
        })
        .first()
        .click();

    await page.waitForTimeout(10000);
    await entrarIframe(page, iframeTab(page));
    await page.waitForTimeout(1500);
    await page.locator('#txtMovimientosCaja_StrIdCaja .dx-lookup-field').first().click();

    await page
        .locator('[data-bind="dxControlsDescendantBindings: true"] div')
        .filter({
            hasText: CAJA_TEXTO
        })
        .nth(8)
        .click();

    await page.waitForTimeout(8000);

    const precioSaldoFinal = parseInt(
        await page.locator('#PnlGridMovimientosCaja .dx-texteditor-input').nth(8).innerText()
    );

    await expect(precioSaldoFinal, 'el calculo no es correcto').toEqual(precioSaldo + precioDoc);
    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba Movimiento de Caja - Test Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiPosConfig.pagina);
    });

    test('Prueba valores luego de un documento - Test Happgi', async ({ page }) => {
        await ejecutarPruebaValoresLuegoDeUn(page, testHappgiPosConfig, ingresarAplicacion);
    });
});

test.describe('Prueba Movimiento de Caja - MiHappgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiPosConfig.pagina);
    });

    test('Prueba valores luego de un documento - MiHappgi', async ({ page }) => {
        await ejecutarPruebaValoresLuegoDeUn(page, miHappgiPosConfig, ingresarAplicacionMiHappgi);
    });
});
