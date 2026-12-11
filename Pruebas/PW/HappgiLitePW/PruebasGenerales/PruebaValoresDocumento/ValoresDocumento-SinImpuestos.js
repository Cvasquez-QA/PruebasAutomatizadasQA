import {
    test,
    expect,
    abrirMovimiento,
    cerrarSesion,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    seleccionarOpcion,
    cerrarPestana,
    escribir
} from '../../../../../Funciones/HelpersHappgiPW.js';
import { miHappgiAdminConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiLiteAdminConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Valida que los totales del documento (Imp. consumo, IVA, subtotal y total) sean la suma de los detalles.
// Antes el archivo no compilaba (cadenas de acciones cortadas por declaraciones), por eso el reporte quedaba vacío.
const FILTRO_TX = '25';
const TX_DOCUMENTO = '25 - VALIDACION CAMPOS';
const PRODUCTO_01 = '01';
const PRODUCTO_03 = '03';
const PRODUCTO_05 = '05';
const PREFIJO_SETP = 'SETP - ';

const campoNumero = page => page.locator('#txtDocumento .dx-texteditor-input');
const buscadorLista = page =>
    page
        .locator('.dx-overlay-content .dx-texteditor-input')
        .filter({
            visible: true
        })
        .nth(0);

/** Convierte '1.234,56' en 1234 (como hacía la prueba original). */
const entero = texto => parseInt(String(texto || '').replace(/\./g, ''), 10) || 0;
const valorCampo = async id => entero(await page.locator(`#${id} .dx-texteditor-input`).first().inputValue());
const valorDetalle = async (campo, linea) =>
    entero(await page.locator(`#txtDocumento_Detalle_${campo}_${linea}`).first().innerText());

async function crearDocumento(page, productos) {
    await abrirMovimiento(page, 'DOCUMENTOS');
    await page.locator('#ListagridDocumentos .dx-icon.dx-icon-add').first().click();
    await page.locator('#Documento_Transaccion .dx-lookup-field').first().click();
    await page.waitForTimeout(2000);

    await escribir(buscadorLista(page), FILTRO_TX, {
        reemplazar: false
    });

    await page.waitForTimeout(2000);
    await seleccionarOpcion(page, TX_DOCUMENTO);
    await page.locator('#txtDocumento_Fecha_Vence .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#txtDocumento_Fecha_Vence .dx-texteditor-input'), testHappgiLiteAdminConfig.fecha, {
        reemplazar: false
    });

    await page
        .locator('#BtnGuardarDocumento span')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await expect(campoNumero(page).first(), 'No se asignó número al documento').not.toHaveValue('', {
        timeout: 20000
    });

    const numero = await campoNumero(page).first().inputValue();

    for (let i = 0; i < productos.length; i++) {
        const linea = i + 1;
        await page.locator(`#txtDocumento_Detalle_Producto_${linea} .dx-icon.dx-icon-search`).first().click();

        await page
            .locator('#gridF4Productos td')
            .filter({
                hasText: productos[i]
            })
            .first()
            .click();

        await page.waitForTimeout(2000);
        await page.keyboard.press('Enter');
        await page.locator(`#txtDocumento_Detalle_Boton_${linea} .dx-icon.dx-icon-check`).first().click();
        await page.waitForTimeout(2000);
    }

    await page
        .locator('#BtnGuardarDocumento span')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(3000);
    await cerrarPestana(page);
    return numero;
}

async function abrirDocumento(page, numero) {
    await abrirMovimiento(page, 'DOCUMENTOS');
    await page.locator('#filtros_Documento_NumeroDocumento .dx-texteditor-input').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#filtros_Documento_NumeroDocumento .dx-texteditor-input'), numero, {
        reemplazar: false
    });

    await page
        .locator('#PnlConsultaDocumentos span')
        .filter({
            hasText: 'Consultar'
        })
        .first()
        .click();

    await page.waitForTimeout(3000);

    await expect(
        page
            .locator('#ListagridDocumentos td')
            .filter({
                hasText: PREFIJO_SETP + numero
            })
            .first(),
        'no se encuentra el documento'
    ).toBeAttached({
        timeout: 15000
    });

    await page
        .locator('#ListagridDocumentos tr.dx-data-row')
        .filter({
            hasText: PREFIJO_SETP + numero
        })
        .locator('.dx-link-edit.dx-icon-edit')
        .first()
        .click();

    await page.waitForTimeout(4000);
}

async function validarTotales(page, lineas) {
    let sumImpuesto1 = 0;
    let sumImpuesto2 = 0;
    let sumSubTotal = 0;
    let sumIva = 0;
    for (let i = 1; i <= lineas; i++) {
        sumSubTotal += await valorDetalle('total', i);
        sumImpuesto1 += await valorDetalle('VrImpuesto', i);
        sumImpuesto2 += await valorDetalle('VrImpuesto2', i);
        sumIva += await valorDetalle('VrIva', i);
    }

    await expect(
        await valorCampo('txtDocumento_ImpCon'),
        'El impuesto al consumo no es la suma de los detalles'
    ).toEqual(sumImpuesto1 + sumImpuesto2);

    await expect(await valorCampo('txtDocumento_Iva'), 'El IVA no es la suma de los detalles').toEqual(sumIva);

    await expect(await valorCampo('txtDocumento_SubTotal'), 'El subtotal no es la suma de los detalles').toEqual(
        sumSubTotal
    );

    await expect(await valorCampo('txtDocumento_Total'), 'El total no corresponde a subtotal + impuestos').toEqual(
        sumSubTotal + sumImpuesto1 + sumImpuesto2 + sumIva
    );
}

async function eliminarDocumentoAbierto(page) {
    await page
        .locator('#BtnEliminarDocumento span')
        .filter({
            hasText: 'Eliminar'
        })
        .first()
        .click();

    await page
        .locator('.swal2-popup button')
        .filter({
            hasText: 'Aceptar'
        })
        .filter({
            visible: true
        })
        .first()
        .click();

    await page.waitForTimeout(3000);
}

async function ejecutarPrueba(page, config, ingresar, productos) {
    await ingresar(page, config);
    const numero = await crearDocumento(page, productos);
    await abrirDocumento(page, numero);
    await validarTotales(page, productos.length);
    // Se elimina el documento de prueba
    await eliminarDocumentoAbierto(page);
    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba Valores Documentos - Impuestos no incluídos - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteAdminConfig.pagina);
    });

    test('Prueba Valores Documento 1 detalle - Test HappgiLite', async ({ page }) => {
        await ejecutarPrueba(page, testHappgiLiteAdminConfig, ingresarAplicacion, [PRODUCTO_01]);
    });

    test('Prueba Valores Documento varios detalles - Test HappgiLite', async ({ page }) => {
        await ejecutarPrueba(page, testHappgiLiteAdminConfig, ingresarAplicacion, [PRODUCTO_01, PRODUCTO_03, PRODUCTO_05]);
    });

    // fixture `Prueba Valores Documentos - Impuestos no incluídos - MiHappgi`
    //     .page(miHappgiAdminConfig.pagina);

    // test('Prueba Valores Documento 1 detalle - MiHappgi', async t => {
    //     await ejecutarPrueba(t, miHappgiAdminConfig, ingresarAplicacionMiHappgi, [PRODUCTO_01]);
    // });
});
