import { test, expect } from '@playwright/test';
import {
    ingresarAplicacion,
    cerrarPestana360,
    cerrarSesion360
} from '../../../../../../Funciones/HelpersHgi360PW.js';

import {
    nuevoDocumento360,
    guardarDocumento360,
    agregarLineaDocumento,
    leerDetalleDocumento,
    leerTotalesDocumento,
    esperarTotalDocumento,
    cargarDocumento360,
    eliminarDocumentoActual360
} from '../../../../../../Funciones/HelpersDocumentos360PW.js';
import { testPosWeb8901Config } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Valores del documento con impuestos no incluidos (test.hgi360.com, AutPos), transacción 25:
// después de grabar las líneas y recargar el documento se valida que
//   Subtotal = suma de "Valor total" de las líneas, Iva = suma del IVA de las líneas y
//   Total = Subtotal + Iva + Imp. consumo. Al final se borra el documento.
// En la versión React el detalle (grid gridDocumentosConsulta) muestra IVA por línea; el impuesto al
// consumo solo se ve en el total (#txtDocumento_ImpCon).
const TX_DOCUMENTO = '25';
const TX_DOCUMENTO_TEXTO = '25 - VALIDACION CAMPOS';
const TOLERANCIA = 1; // redondeo de decimales

async function validarValores(page) {
    await esperarTotalDocumento(page, total => total > 0, 'El total del documento quedó en 0');
    const lineas = await leerDetalleDocumento(page);
    const totales = await leerTotalesDocumento(page);
    const sumaValor = lineas.reduce((s, l) => s + (l.num['valor total'] || 0), 0);
    const sumaIva = lineas.reduce((s, l) => s + (l.num.iva || 0), 0);
    const detalle = JSON.stringify({ totales, sumaValor, sumaIva });

    expect(Math.abs(totales.subtotal - sumaValor), `El subtotal no es la suma del valor total de las líneas ${detalle}`).toBeLessThanOrEqual(TOLERANCIA);
    expect(Math.abs(totales.iva - sumaIva), `El IVA no es la suma del IVA de las líneas ${detalle}`).toBeLessThanOrEqual(TOLERANCIA);
    expect(Math.abs(totales.total - (totales.subtotal + totales.iva + totales.impcon)), `El total no es Subtotal + Iva + Imp. consumo ${detalle}`)
        .toBeLessThanOrEqual(TOLERANCIA);
}

async function ejecutarPrueba(page, config, productos) {
    await ingresarAplicacion(page, config);
    await nuevoDocumento360(page, TX_DOCUMENTO, TX_DOCUMENTO_TEXTO);
    const numero = await guardarDocumento360(page);
    for (const producto of productos) {
        await agregarLineaDocumento(page, producto);
    }
    await guardarDocumento360(page);

    // Recargar el documento y validar los valores guardados
    await cerrarPestana360(page);
    await nuevoDocumento360(page, TX_DOCUMENTO, TX_DOCUMENTO_TEXTO);
    await cargarDocumento360(page, numero);
    await validarValores(page);

    await eliminarDocumentoActual360(page);
    await cerrarPestana360(page);
    await cerrarSesion360(page);
}

test.describe('Prueba Valores Documentos - Impuestos no incluídos - Test Hgi360 Standard', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPosWeb8901Config.pagina);
    });

    test('Prueba Valores Documento 1 detalle - Test Hgi360 Standard', async ({ page }) => {
        await ejecutarPrueba(page, testPosWeb8901Config, ['01']);
    });

    test('Prueba Valores Documento varios detalles - Test Hgi360 Standard', async ({ page }) => {
        await ejecutarPrueba(page, testPosWeb8901Config, ['01', '03', '05']);
    });
});
