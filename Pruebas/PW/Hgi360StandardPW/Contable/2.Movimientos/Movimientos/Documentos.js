import { test, expect } from '@playwright/test';
import {
    abrirMovimientos360,
    btnConfirmarDialogo,
    cerrarPestana360,
    cerrarSesion360,
    elegirEnLookup360,
    escribir,
    existe,
    ingresarAplicacion,
    textoExacto
} from '../../../../../../Funciones/HelpersHgi360PW.js';
import { testContable8901Config } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Contable > Movimientos > Documentos (test.hgi360.com, AutContable).
 * [13-dic-2026] Flujo verificado en vivo (HGI-09): Nuevo → comprobante → Guardar encabezado →
 * línea por teclado (Cuenta Enter, Detalle Enter, Tercero Enter queda en 0, Débito Enter Crédito) →
 * BtnGuardarLineaConDocumentoDetalle. Mensajes: "Documento guardado/actualizado con exito",
 * "Documento eliminado con éxito"; la confirmación de eliminar es .swal2-confirm.
 * [11-dic-2026] Formulario React Contable: la opción abre la lista (#BtnNuevoConDocumento);
 * el formulario (#PnlGestionConDocumentos) sale con Nuevo. Las líneas se confirman con
 * #BtnGuardarLineaConDocumentoDetalle.
 *  1. Crea documento comprobante 09 con débito y crédito por el mismo valor y guarda.
 *  2. Agrega otro par débito/crédito, guarda y valida totales.
 *  3. Elimina el documento.
 */

const COMPROBANTE = '09';
const COMPROBANTE_TEXTO = '09 - CAJA MENOR';
const CUENTA = '11050501';
const VALOR_1 = 1000;
const VALOR_2 = 500;
const DETALLE = 'PRUEBA QA DOCUMENTOS CONTABLE';

const LOOKUP_COMPROBANTE = '#ConDocumento_Gestion_Comprobante';
const listaNuevo = page => page.locator('#BtnNuevoConDocumento').filter({ visible: true });
const formulario = page => page.locator('#PnlGestionConDocumentos').filter({ visible: true });
const campoComprobante = page => page.locator(`${LOOKUP_COMPROBANTE} .dx-lookup-field`).filter({ visible: true });
const numeroDocumento = page => page.locator('#txtConDocumentoGestion .dx-texteditor-input').filter({ visible: true });
const btnGuardarDoc = page => page.locator('#BtnGuardarConDocumento span').filter({ hasText: 'Guardar', visible: true });
const btnEliminarDoc = page => page.locator('#PnlGestionConDocumentos span').filter({ hasText: 'Eliminar', visible: true });
const btnGuardarLinea = page => page.locator(
    '#BtnGuardarLineaConDocumentoDetalle .dx-icon.dx-icon-save, #BtnGuardarLineaConDocumentoDetalle'
).filter({ visible: true });
const inputDetalle = (page, nombre) => page.locator(`#txtConDocumento_Detalle_${nombre} .dx-texteditor-input`)
    .filter({ visible: true });
const filasDetalle = page => page.locator('#gridConDocumentos_DetalleConsulta tr.dx-data-row').filter({ visible: true });
const totalDebito = page => page.locator('#txtConDocumentoDescripcionDebito .dx-texteditor-input');
const totalCredito = page => page.locator('#txtConDocumentoDescripcionCredito .dx-texteditor-input');
const totalDiferencia = page => page.locator('#txtConDocumentoDescripcionDiferencia .dx-texteditor-input');
const toast = (page, texto) => page.locator('.dx-toast-message, .dx-toast-content, [role=alert], .Toastify__toast')
    .filter({ hasText: texto, visible: true });
const btnConfirmarEliminar = page => page.locator('.swal2-popup button.swal2-confirm').filter({ visible: true });

const aNumero = texto => Number(String(texto || '0').replace(/[^\d,.-]/g, '').replace(/\./g, '').replace(',', '.')) || 0;
const leerValor = async locator => aNumero(await locator.first().inputValue().catch(() => '0'));

async function aceptarDialogoSiExiste(page, timeout = 2000) {
    if (await existe(btnConfirmarDialogo(page), timeout)) {
        await btnConfirmarDialogo(page).first().click();
        await page.waitForTimeout(1000);
    }
}

async function abrirListaDocumentos(page) {
    await abrirMovimientos360(page, 'Documentos');
    await expect(page.locator('.erp-page-skeleton-toolbar').filter({ visible: true })).toHaveCount(0, { timeout: 20000 });
    await expect(listaNuevo(page).first(), 'No apareció BtnNuevoConDocumento en la lista de Documentos Contable')
        .toBeVisible({ timeout: 20000 });
}

/** Lista → Nuevo → comprobante → Guardar encabezado (habilita el detalle). */
async function nuevoDocumento(page, guardarEncabezado = true) {
    const iconoNuevo = listaNuevo(page).locator('.dx-icon.dx-icon-add, .dx-button-content');
    if (await iconoNuevo.count()) {
        await iconoNuevo.first().click();
    } else {
        await listaNuevo(page).first().click();
    }
    await page.waitForTimeout(2000);
    if (!(await existe(campoComprobante(page), 3000))) {
        await listaNuevo(page).first().click();
        await page.waitForTimeout(2000);
    }
    await expect(campoComprobante(page).first(), 'No se abrió el formulario tras BtnNuevoConDocumento')
        .toBeVisible({ timeout: 15000 });
    await elegirEnLookup360(page, LOOKUP_COMPROBANTE, COMPROBANTE_TEXTO, COMPROBANTE);
    if (!guardarEncabezado) return '';
    await expect(btnGuardarDoc(page).first(), 'No está Guardar del documento').toBeVisible({ timeout: 10000 });
    await btnGuardarDoc(page).first().click();
    await page.waitForTimeout(2500);
    await aceptarDialogoSiExiste(page);
    await expect(toast(page, /guardado con [eé]xito/i).first(), 'No salió "Documento guardado con exito" al guardar el encabezado')
        .toBeVisible({ timeout: 10000 });
    await expect(inputDetalle(page, 'Cuenta').first(), 'No se habilitó la línea del detalle tras Guardar el encabezado')
        .toBeVisible({ timeout: 15000 });
    return numeroDocumento(page).first().inputValue();
}

/** Línea del detalle por teclado, como la captura el usuario: Cuenta → Detalle → Tercero (0) → Débito → Crédito. */
async function agregarLinea(page, cuenta, debito, credito) {
    const antes = await filasDetalle(page).count();
    const cuentaInput = inputDetalle(page, 'Cuenta').first();
    await cuentaInput.click();
    await cuentaInput.fill(cuenta);
    await page.keyboard.press('Enter');
    await expect(inputDetalle(page, 'Detalle').first(), `La cuenta ${cuenta} no pasó al campo Detalle`)
        .toBeFocused({ timeout: 10000 });
    await page.keyboard.type(DETALLE);
    await page.keyboard.press('Enter');
    await expect(inputDetalle(page, 'Tercero').first(), 'No pasó al campo Tercero').toBeFocused({ timeout: 10000 });
    await page.keyboard.press('Enter'); // acepta el tercero 0 - GENERAL
    await expect(inputDetalle(page, 'Debito').first(), 'No pasó al campo Débito tras el Tercero').toBeFocused({ timeout: 10000 });

    if (!debito) {
        await page.keyboard.press('Enter');
        await expect(inputDetalle(page, 'Credito').first(), 'No pasó al campo Crédito').toBeFocused({ timeout: 10000 });
    }
    await page.keyboard.press('Control+A');
    await page.keyboard.type(String(debito || credito));

    await expect(btnGuardarLinea(page).first(), 'No está BtnGuardarLineaConDocumentoDetalle')
        .toBeVisible({ timeout: 10000 });
    await btnGuardarLinea(page).first().click();
    await page.waitForTimeout(1500);
    await aceptarDialogoSiExiste(page, 1000);
    await expect.poll(() => filasDetalle(page).count(),
        { message: `No se agregó la línea (${debito ? 'Débito' : 'Crédito'} ${debito || credito}) con Guardar línea`, timeout: 10000 })
        .toBeGreaterThan(antes);
}

async function guardarDocumento(page) {
    await btnGuardarDoc(page).first().click();
    await expect(toast(page, /(guardado|actualizado) con [eé]xito/i).first(), 'No salió el mensaje de documento guardado/actualizado')
        .toBeVisible({ timeout: 10000 });
    await aceptarDialogoSiExiste(page, 1000);
    const numero = await numeroDocumento(page).first().inputValue();
    expect(numero, 'El documento contable no quedó guardado (sin número)').toBeTruthy();
    return numero;
}

async function validarCuadrado(page, valorEsperado, momento) {
    await expect.poll(() => leerValor(totalDebito(page)),
        { message: `${momento}: el total débito no es ${valorEsperado}`, timeout: 10000 }).toBe(valorEsperado);
    expect(await leerValor(totalCredito(page)), `${momento}: el total crédito no es ${valorEsperado}`).toBe(valorEsperado);
    expect(await leerValor(totalDiferencia(page)), `${momento}: el documento no quedó cuadrado`).toBe(0);
}

async function eliminarDocumento(page) {
    await expect(btnEliminarDoc(page).first(), 'No apareció Eliminar en el documento').toBeVisible({ timeout: 10000 });
    await btnEliminarDoc(page).first().click();
    await expect(btnConfirmarEliminar(page).first(), 'No pidió confirmación para eliminar').toBeVisible({ timeout: 10000 });
    await btnConfirmarEliminar(page).first().click();
    await expect(toast(page, /eliminado con [eé]xito/i).first(), 'No salió "Documento eliminado con éxito"')
        .toBeVisible({ timeout: 10000 });
}

async function cerrarDocumentos(page) {
    await page.keyboard.press('Escape').catch(() => undefined);
    await cerrarPestana360(page);
    await aceptarDialogoSiExiste(page, 3000);
}

async function ejecutarPruebaDocumentos(page, config) {
    await ingresarAplicacion(page, config);
    await abrirListaDocumentos(page);
    const numero = await nuevoDocumento(page);

    let eliminado = false;
    try {
        // 1. Crear: débito y crédito por el mismo valor
        await agregarLinea(page, CUENTA, VALOR_1, 0);
        await agregarLinea(page, CUENTA, 0, VALOR_1);
        await validarCuadrado(page, VALOR_1, 'Al crear');
        await guardarDocumento(page);

        // 2. Modificar: otro par débito/crédito
        await agregarLinea(page, CUENTA, VALOR_2, 0);
        await agregarLinea(page, CUENTA, 0, VALOR_2);
        await validarCuadrado(page, VALOR_1 + VALOR_2, 'Después de modificar');
        expect(await filasDetalle(page).count(), 'El documento modificado no tiene las 4 líneas').toBe(4);
        await guardarDocumento(page);

        // 3. Eliminar
        await eliminarDocumento(page);
        eliminado = true;
        await cerrarDocumentos(page);
    } finally {
        if (!eliminado && numero) {
            await (async () => {
                if (!(await existe(formulario(page)))) {
                    await abrirListaDocumentos(page);
                    await nuevoDocumento(page, false); // solo elige el comprobante, no crea otro documento
                }
                await escribir(numeroDocumento(page), numero);
                await page.keyboard.press('Enter');
                await page.waitForTimeout(2000);
                await eliminarDocumento(page);
                await cerrarDocumentos(page);
            })().catch(() => undefined);
        }
    }
    await cerrarSesion360(page);
}

test.describe('Prueba Documentos Contable - Test Hgi360 Standard', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testContable8901Config.pagina);
    });

    test('Prueba Documentos Test Hgi360 contable - Test Hgi360 Standard', async ({ page }) => {
        await ejecutarPruebaDocumentos(page, testContable8901Config);
    });
});
