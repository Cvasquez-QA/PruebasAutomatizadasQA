import { test, expect } from '@playwright/test';
import {
    ingresarAplicacion,
    cerrarPestana360,
    cerrarSesion360
} from '../../../../../../Funciones/HelpersHgi360PW.js';

import {
    nuevoDocumento360,
    elegirTerceroDocumento,
    escribirDependenciaDocumento,
    guardarDocumento360,
    agregarLineaDocumento,
    editarCantidadLineaDocumento,
    leerDetalleDocumento,
    leerTotalesDocumento,
    esperarLineasDocumento,
    esperarTotalDocumento,
    cargarDocumento360,
    eliminarDocumentoActual360,
    enviarDocumentoDian360
} from '../../../../../../Funciones/HelpersDocumentos360PW.js';
import { testPosWeb8901Config } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Movimientos > Documentos (test.hgi360.com, AutPos).
// CRUD: transacción 25 con 4 líneas, edición de cantidades, recarga y eliminación del documento.
// ENVIO: transacción 0101Doc al tercero HGI S.A.S, envío a la DIAN y validación de que queda el XML
// (este documento queda creado: una factura enviada a la DIAN no se puede borrar).
const TX_DOCUMENTO = '25';
const TX_DOCUMENTO_TEXTO = '25 - VALIDACION CAMPOS';
const DEPENDENCIA = '0';
const LINEAS = [
    { producto: '01', cantidad: '1', valor: '1000' },
    { producto: '02', cantidad: '2', valor: '2000' },
    { producto: '03', cantidad: '3', valor: '3000' },
    { producto: '04', cantidad: '4', valor: '4000' }
];
const CANTIDAD_EDIT_1 = '2';
const CANTIDAD_EDIT_2 = '3';

const TX_DOCUMENTO_ENVIO = '0101Doc';
const TX_DOCUMENTO_ENVIO_TEXTO = '0101Doc - PRUEBA FACTURA DE VENTA';
const TERCERO_ENVIO = '811021438';
const PRODUCTO = '010203';

const subtotalEsperado = lineas => lineas.reduce((suma, l) => suma + Number(l.cantidad) * Number(l.valor), 0);

async function validarTotales(page, subtotal) {
    await esperarTotalDocumento(page, total => total >= subtotal, `El total debería ser al menos ${subtotal}`);
    const totales = await leerTotalesDocumento(page);
    expect(totales.subtotal, 'El subtotal no corresponde a cantidad x valor unitario').toEqual(subtotal);
    expect(totales.total, `El total no es Subtotal + Iva + ImpCon (${JSON.stringify(totales)})`)
        .toEqual(totales.subtotal + totales.iva + totales.impcon);
}

async function ejecutarPruebaCrud(page, config) {
    await ingresarAplicacion(page, config);
    await nuevoDocumento360(page, TX_DOCUMENTO, TX_DOCUMENTO_TEXTO);
    await escribirDependenciaDocumento(page, DEPENDENCIA);
    const numero = await guardarDocumento360(page);

    for (const linea of LINEAS) {
        await agregarLineaDocumento(page, linea.producto, { cantidad: linea.cantidad, valor: linea.valor });
    }
    await validarTotales(page, subtotalEsperado(LINEAS));

    // Editar cantidades de las dos primeras líneas
    await editarCantidadLineaDocumento(page, 0, CANTIDAD_EDIT_1);
    await editarCantidadLineaDocumento(page, 1, CANTIDAD_EDIT_2);
    const editadas = LINEAS.map((l, i) => ({ ...l, cantidad: i === 0 ? CANTIDAD_EDIT_1 : i === 1 ? CANTIDAD_EDIT_2 : l.cantidad }));
    await validarTotales(page, subtotalEsperado(editadas));
    await guardarDocumento360(page);

    // Recargar el documento y validar que quedó con las 4 líneas y las cantidades editadas
    await cerrarPestana360(page);
    await nuevoDocumento360(page, TX_DOCUMENTO, TX_DOCUMENTO_TEXTO);
    await cargarDocumento360(page, numero);
    const lineas = await esperarLineasDocumento(page, LINEAS.length, 'El documento recargado no tiene las 4 líneas');
    expect(lineas[0].num.cantidad, 'No quedó la cantidad editada de la línea 1').toEqual(Number(CANTIDAD_EDIT_1));
    expect(lineas[1].num.cantidad, 'No quedó la cantidad editada de la línea 2').toEqual(Number(CANTIDAD_EDIT_2));

    // Eliminar el documento
    await eliminarDocumentoActual360(page);
    await cerrarPestana360(page);
    await cerrarSesion360(page);
}

async function ejecutarPruebaEnvio(page, config) {
    await ingresarAplicacion(page, config);
    await nuevoDocumento360(page, TX_DOCUMENTO_ENVIO, TX_DOCUMENTO_ENVIO_TEXTO);
    await elegirTerceroDocumento(page, TERCERO_ENVIO);
    await escribirDependenciaDocumento(page, DEPENDENCIA);
    const numero = await guardarDocumento360(page);

    await agregarLineaDocumento(page, PRODUCTO, { cantidad: '1', valor: '1000' });
    await esperarTotalDocumento(page, total => total > 0, 'El total del documento quedó en 0');
    await guardarDocumento360(page);

    const mensaje = await enviarDocumentoDian360(page);
    expect(/error|no se pudo|rechaz/i.test(mensaje), `No se pudo enviar el documento: ${mensaje}`).toBeFalsy();

    // Recargar el documento y validar que ya tiene el XML de la DIAN
    await cerrarPestana360(page);
    await nuevoDocumento360(page, TX_DOCUMENTO_ENVIO, TX_DOCUMENTO_ENVIO_TEXTO);
    await cargarDocumento360(page, numero);
    await page.locator('#BtnDian').first().click();
    await expect(page.locator('.dx-overlay-content .dx-list-item').filter({ visible: true }).filter({ hasText: 'XML' }).first(),
        'El documento no quedó enviado a la DIAN (sin opción XML)').toBeAttached({ timeout: 10000 });
    await page.keyboard.press('Escape');

    await cerrarPestana360(page);
    await cerrarSesion360(page);
}

test.describe('Prueba Documentos testERP Pos - Test Hgi360 Standard', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPosWeb8901Config.pagina);
    });

    test('Prueba CRUD Documentos testerp - Test Hgi360 Standard', async ({ page }) => {
        await ejecutarPruebaCrud(page, testPosWeb8901Config);
    });

    test('Prueba ENVIO Documentos testerp - Test Hgi360 Standard', async ({ page }) => {
        await ejecutarPruebaEnvio(page, testPosWeb8901Config);
    });
});
