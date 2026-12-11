import {
    test,
    expect,
    abrirMaestros,
    abrirMovimiento,
    cerrarPestana,
    cerrarSesion,
    filtrarPor,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    seleccionarOpcion,
    entrarIframe,
    iframeTab as iframeTabPW,
    escribir,
    localizar
} from '../../../../../../Funciones/HelpersHappgiPW.js';
import { miHappgiAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiLiteAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

const iframeTab = page => (page.__real || page).locator('iframe[id^="iframe_tab_"]');
const celdaSaldoBodega = page => page.locator('#gridProductosSaldos .dx-data-row td[aria-colindex="2"]');

const PRODUCTO = '010202';
const BODEGA = '0 - GENERAL';
const BODEGA_FILTRO = '0';
const valorTomaFisica = 10;
const TX_AJUSTE_ENTRADA = 'AJUSTE ENTRADA';
const TX_AJUSTE_SALIDA = 'AJUSTE SALIDA';
const FILTRO_AJUSTE = 'ajuste';
const FILTRO_SALIDA = 'salida';
const OBSERVACION_TOMA_FISICA = 'PruebaObs';

const parseNumeroTexto = texto => parseFloat(String(texto).replace(/\./g, '').replace(/,/g, '.')) || 0;

const abrirTomaFisica = async page => {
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
            hasText: 'INVENTARIO - TOMA FÍSICA'
        })
        .first()
        .click();

    await page.waitForTimeout(1500);
    await entrarIframe(page, iframeTabPW(page));
    await page.waitForTimeout(1500);
};

const filtrarYEditarProducto = async page => {
    await escribir(page.locator('#gridProductos .dx-texteditor-input'), PRODUCTO, {
        reemplazar: false
    });

    await page.waitForTimeout(2000);
    await page.locator('#gridProductos [class^="dx-button-mode-contained dx-link dx-link-edit"]').nth(1).click();
};

const filtrarSaldoBodega = async page => {
    await page.locator('#gridProductosSaldos .dx-button-content').first().click();

    await escribir(page.locator('#gridProductosSaldos .dx-texteditor-input'), BODEGA_FILTRO, {
        reemplazar: false
    });

    await page.waitForTimeout(2000);
};

const obtenerSaldoProducto = async () => {
    const texto = await celdaSaldoBodega(page).first().innerText();
    return parseNumeroTexto(texto);
};

const seleccionarTransaccionAjuste = async (page, valorSaldoProducto) => {
    if (valorTomaFisica < valorSaldoProducto) {
        await filtrarPor(page, FILTRO_AJUSTE);
        await page.waitForTimeout(2000);
        await seleccionarOpcion(page, TX_AJUSTE_ENTRADA);
    } else {
        await filtrarPor(page, FILTRO_SALIDA);
        await page.waitForTimeout(2000);
        await seleccionarOpcion(page, TX_AJUSTE_SALIDA);
    }
};

const ingresarValorFisicoTomaFisica = async (page, indice, valor) => {
    const campo = `#txtTomaFisica_Detalle_Fisico_cursor_${indice}`;

    await localizar(page, campo).first().click();
    await page.keyboard.press('Enter');
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(localizar(page, campo), String(valor), {
        reemplazar: false
    });

    await page.keyboard.press('Enter');
};

async function ejecutarPrueba(page, config, ingresar) {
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

    await page
        .locator('td')
        .filter({
            hasText: PRODUCTO
        })
        .first()
        .click();

    await page.keyboard.press('Enter');

    await ingresarValorFisicoTomaFisica(page, 1, valorTomaFisica);

    await escribir(
        page.locator('#txtTomaFisica_Detalle_Observaciones_1 .dx-texteditor-input'),
        OBSERVACION_TOMA_FISICA,
        {
            reemplazar: false
        }
    );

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
    await abrirMovimiento(page, 'DOCUMENTOS');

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
            .locator('.dx-toast-success, .dx-toast-content, .swal2-popup, .erp-toast')
            .filter({
                hasText: /guardad|[eé]xito|correctamente/i
            })
            .first(),
        'No se confirmó el guardado del ajuste de inventario'
    ).toBeAttached({
        timeout: 15000
    });

    await cerrarPestana(page);
    await abrirMaestros(page, 'PRODUCTOS');
    await filtrarYEditarProducto(page);
    await filtrarSaldoBodega(page);

    const saldoFinal = await obtenerSaldoProducto();

    await expect(saldoFinal).toEqual(valorTomaFisica);
    await page.locator('#BtnGuardarProducto').first().click();
    await page.waitForTimeout(2000);

    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba Inventario - Toma Fisica - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteAdminConfig.pagina);
    });

    test('Toma fisica y ajuste de inventario Admin - Test HappgiLite', async ({ page }) => {
        await ejecutarPrueba(page, testHappgiLiteAdminConfig, ingresarAplicacion);
    });

    // fixture `Prueba Inventario - Toma Fisica - MiHappgi`
    //     .page(miHappgiAdminConfig.pagina);

    // test('Toma fisica y ajuste de inventario Admin - MiHappgi', async t => {
    //     await ejecutarPrueba(t, miHappgiAdminConfig, ingresarAplicacionMiHappgi);
    // });
});
