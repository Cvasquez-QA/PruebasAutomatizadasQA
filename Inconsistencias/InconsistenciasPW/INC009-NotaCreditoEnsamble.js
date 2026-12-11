import { test, expect } from '@playwright/test';
import { testPosWebConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';
import { cerrarSesion360, elegirEnLookup360, escribir, existe, ingresarAplicacion } from '../../Funciones/HelpersHgi360PW.js';
import {
    TX_PV,
    TX_PV_FILTRO,
    abrirPuntoDeVenta360,
    agregarProductoPV,
    elegirTransaccionPV,
    eliminarTemporalPV,
    esperarTotalPV,
    limpiarTemporalPV,
    pagarEfectivoPV,
    salirPuntoDeVenta360
} from '../../Funciones/HelpersPos360PW.js';

/**
 * INC09 - Nota crédito de un producto ensamble (pp01) en el Punto de Venta (test.hgi360.com, POS).
 * Crea la nota crédito 85 con referencia a una factura 0101 y valida que carguen sus líneas.
 * La nota queda como temporal y se elimina al final.
 */

const PRODUCTO_ENSAMBLE = 'pp01';
const TX_NOTA_FILTRO = 'NOTA';
const TX_NOTA = '85 - NOTA CREDITO PUNTO DE VENTA';
const TERCERO = '811021438 - HGI S.A.S';

async function atenderAviso(page, paso) {
    const aviso = page.locator('.swal2-popup').filter({ visible: true });
    if (!await existe(aviso, 4000)) {
        return;
    }
    const texto = (await aviso.innerText()).replace(/\s+/g, ' ').trim();
    expect(/no existe|debes?|error|no se puede|inv[aá]lid/i.test(texto),
        `${paso}: el ERP respondió "${texto}"`).toBeFalsy();
    await page.locator('button.swal2-confirm').filter({ visible: true }).click();
    await page.waitForTimeout(1500);
}

async function cerrarAvisoAbierto(page) {
    const confirmar = page.locator('button.swal2-confirm').filter({ visible: true });
    if (await existe(confirmar, 1000)) {
        await confirmar.click();
        await page.waitForTimeout(1000);
    }
}

async function crearNotaCreditoConReferencia(page, numeroReferencia) {
    const cargarReferencia = page.locator('#PuntoDeVenta_documento_ref .dx-icon-arrowdown').filter({ visible: true });

    await elegirTransaccionPV(page, TX_NOTA_FILTRO, TX_NOTA);
    await elegirEnLookup360(page, '#PuntoDeVenta_Tercero', TERCERO, 'hgi');
    await elegirEnLookup360(page, '#PuntoDeVenta_NotasDIAN', '6 - Otros');
    await elegirEnLookup360(page, '#PuntoDeVenta_transaccion_ref', TX_PV, TX_PV_FILTRO);
    await escribir(page.locator('#PuntoDeVenta_documento_ref .dx-texteditor-input'), String(numeroReferencia));
    if (await existe(cargarReferencia, 1000)) {
        await cargarReferencia.click();
        await atenderAviso(page, `Cargar el documento de referencia ${numeroReferencia}`);
    }

    await page.locator('#PuntoDeVenta_BtnGuardarDocumento').filter({ visible: true }).click();
    await atenderAviso(page, 'Guardar el encabezado de la nota crédito');
    const toastError = page.locator('.erp-toast[data-type="error"]').filter({ visible: true });
    expect(await existe(toastError, 3000), 'El ERP mostró un error al guardar la nota crédito').toBeFalsy();
    await esperarTotalPV(page, total => total !== 0,
        `No se cargaron en la nota crédito las líneas del documento ${numeroReferencia}`, 20000);
}

async function validarReferenciaDisponible(page) {
    await elegirTransaccionPV(page, TX_NOTA_FILTRO, TX_NOTA);
    await page.locator('#PuntoDeVenta_transaccion_ref .dx-lookup-field').click();
    const buscador = page.locator('.dx-overlay-content').filter({ visible: true }).locator('.dx-texteditor-input');
    if (await existe(buscador, 5000)) {
        await escribir(buscador.first(), TX_PV_FILTRO);
        await page.waitForTimeout(2000);
    }
    const opcion = page.locator('.dx-overlay-content').filter({ visible: true }).locator('.dx-list-item')
        .filter({ hasText: TX_PV_FILTRO });
    const disponible = await existe(opcion, 8000);
    await page.keyboard.press('Escape');
    await page.waitForTimeout(800);
    expect(disponible, `La nota ${TX_NOTA} no ofrece la transacción ${TX_PV} como referencia ("Transacción de referencia" sin datos)`).toBeTruthy();
}

test.describe('Inconsistencias Erp Web', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPosWebConfig.pagina);
    });

    test('INC09-NotaCreditoEnsamble', async ({ page }) => {
        await ingresarAplicacion(page, testPosWebConfig);
        await abrirPuntoDeVenta360(page);
        await validarReferenciaDisponible(page);
        await elegirTransaccionPV(page);
        await limpiarTemporalPV(page);
        await agregarProductoPV(page, PRODUCTO_ENSAMBLE, '1');
        await pagarEfectivoPV(page);
        const factura = (await page.locator('#lblPuntoDeVenta_UltimoDocumento').innerText()).trim();
        expect(factura, 'No se capturó el número de la factura').not.toBe('');

        try {
            await crearNotaCreditoConReferencia(page, factura);
        } finally {
            await cerrarAvisoAbierto(page);
            await eliminarTemporalPV(page).catch(() => undefined);
        }

        await salirPuntoDeVenta360(page);
        await cerrarSesion360(page);
    });

    test('INC09.2-NotaCreditoEnsamble', async ({ page }) => {
        const documentoNew = page.locator('#txtPuntoDeVenta_DocumentoNew .dx-texteditor-input');

        await ingresarAplicacion(page, testPosWebConfig);
        await abrirPuntoDeVenta360(page);
        await elegirTransaccionPV(page);
        await limpiarTemporalPV(page);
        await agregarProductoPV(page, PRODUCTO_ENSAMBLE, '1');
        const temporal = (await documentoNew.inputValue()).trim();
        expect(temporal, 'No se capturó el número del documento temporal').not.toBe('');

        try {
            await crearNotaCreditoConReferencia(page, temporal);
        } finally {
            await cerrarAvisoAbierto(page);
            await eliminarTemporalPV(page).catch(() => undefined);
            await elegirTransaccionPV(page).catch(() => undefined);
            await limpiarTemporalPV(page).catch(() => undefined);
        }

        await salirPuntoDeVenta360(page);
        await cerrarSesion360(page);
    });
});