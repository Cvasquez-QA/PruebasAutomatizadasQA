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
import { testContableConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Contable > Movimientos > Documentos (test.hgi360.com, usuario contable).
 * [11-dic-2026] Reescrita para Contable: antes era copia de la prueba de Administrativo (transacción 01FE con productos).
 * Formulario nuevo (React): Comprobante / Documento / Fecha, línea de captura #txtConDocumento_Detalle_<Campo>
 * y las líneas ya agregadas en #gridConDocumentos_DetalleConsulta.
 *  1. Crea un documento del comprobante 09 con una línea débito y una crédito por el mismo valor y lo guarda.
 *  2. Lo vuelve a abrir por número, le agrega otro par débito/crédito y lo guarda.
 *  3. Lo abre de nuevo, valida que el total débito cambió y quedó cuadrado, y lo elimina.
 */

const COMPROBANTE = '09'; // 09 - CAJA MENOR
const CUENTA_DEBITO = '11050501';
const CUENTA_CREDITO = '11050501';
const VALOR_1 = 1000;
const VALOR_2 = 500;
const DETALLE = 'PRUEBA QA DOCUMENTOS CONTABLE';

const LOOKUP_COMPROBANTE = '#ConDocumento_Gestion_Comprobante';
const formulario = page => page.locator('#PnlGestionConDocumentos').filter({ visible: true });
const campoComprobante = page => page.locator(`${LOOKUP_COMPROBANTE} .dx-lookup-field`).filter({ visible: true });
const numeroDocumento = page => page.locator('#txtConDocumentoGestion .dx-texteditor-input').filter({ visible: true });
const botonFormulario = (page, texto) => formulario(page)
    .locator(`[role="button"][aria-label="${texto}"], #Btn${texto}ConDocumento`)
    .filter({ visible: true });
const campoDetalle = (page, nombre) => page.locator(`#txtConDocumento_Detalle_${nombre}`).filter({ visible: true });
const inputDetalle = (page, nombre) => campoDetalle(page, nombre).locator('.dx-texteditor-input');
const buscarCuenta = page => campoDetalle(page, 'Cuenta').locator('[role="button"][aria-label="Buscar"]');
const filasDetalle = page => page.locator('#gridConDocumentos_DetalleConsulta tr.dx-data-row').filter({ visible: true });
const totalDebito = page => page.locator('#txtConDocumentoDescripcionDebito .dx-texteditor-input');
const totalCredito = page => page.locator('#txtConDocumentoDescripcionCredito .dx-texteditor-input');
const totalDiferencia = page => page.locator('#txtConDocumentoDescripcionDiferencia .dx-texteditor-input');

/** "1.500,00" -> 1500 */
const aNumero = texto => Number(String(texto || '0').replace(/[^\d,.-]/g, '').replace(/\./g, '').replace(',', '.')) || 0;
const leerValor = async locator => aNumero(await locator.first().inputValue().catch(() => '0'));

async function aceptarDialogoSiExiste(page, timeout = 2000) {
    if (await existe(btnConfirmarDialogo(page), timeout)) {
        await btnConfirmarDialogo(page).first().click();
        await page.waitForTimeout(1000);
    }
}

/** true cuando el botón Buscar de la cuenta en la línea de captura está habilitado. */
async function detalleHabilitado(page, timeout) {
    const boton = buscarCuenta(page).first();
    const inicio = Date.now();
    do {
        if (await boton.count()) {
            const habilitado = await boton.evaluate(el =>
                el.getAttribute('aria-disabled') !== 'true' && !el.classList.contains('dx-state-disabled')).catch(() => false);
            if (habilitado) {
                return true;
            }
        }
        await page.waitForTimeout(500);
    } while (Date.now() - inicio < timeout);
    return false;
}

async function abrirDocumentos(page) {
    await abrirMovimientos360(page, 'Documentos');
    await expect(page.locator('.erp-page-skeleton-toolbar').filter({ visible: true })).toHaveCount(0, { timeout: 20000 });
    await expect(formulario(page).first(), 'No cargó el formulario de Movimientos > Documentos (Contable)')
        .toBeVisible({ timeout: 20000 });
    await expect(campoComprobante(page).first(), 'No apareció el campo Comprobante en el documento contable')
        .toBeVisible({ timeout: 15000 });
}

/** Documento nuevo con el comprobante elegido y la línea de captura habilitada. */
async function nuevoDocumento(page) {
    const nuevo = botonFormulario(page, 'Nuevo');
    if (await nuevo.count()) {
        await nuevo.first().click();
        await page.waitForTimeout(1000);
    }
    await elegirEnLookup360(page, LOOKUP_COMPROBANTE, COMPROBANTE, COMPROBANTE);
    await page.waitForTimeout(1500);
    if (!(await detalleHabilitado(page, 8000)) && await nuevo.count()) {
        await nuevo.first().click();
        await page.waitForTimeout(1500);
    }
    expect(await detalleHabilitado(page, 10000),
        `No se habilitó la línea del detalle después de elegir el comprobante ${COMPROBANTE}`).toBe(true);
}

/** Abre un documento existente del comprobante por su número. */
async function abrirDocumento(page, numero) {
    await elegirEnLookup360(page, LOOKUP_COMPROBANTE, COMPROBANTE, COMPROBANTE);
    await page.waitForTimeout(1000);
    await escribir(numeroDocumento(page), numero);
    await page.keyboard.press('Enter');
    await page.waitForTimeout(1500);
    if (!(await existe(filasDetalle(page), 5000))) {
        await page.locator('#btnConsultarConDocumento').filter({ visible: true }).first().click();
    }
    await aceptarDialogoSiExiste(page);
    await expect(filasDetalle(page).first(), `No cargaron las líneas del documento ${COMPROBANTE}-${numero}`)
        .toBeVisible({ timeout: 15000 });
}

async function elegirCuenta(page, cuenta) {
    await escribir(inputDetalle(page, 'Cuenta'), cuenta);
    await page.keyboard.press('Enter');
    await page.waitForTimeout(1500);
    // Si abrió el buscador, se elige la cuenta de la lista
    const cuentaEnPopup = page.locator('.dx-popup-content, .dx-overlay-content').filter({ visible: true })
        .locator('td').filter({ hasText: textoExacto(cuenta) });
    if (await existe(cuentaEnPopup, 2000)) {
        await cuentaEnPopup.first().dblclick();
        await page.waitForTimeout(1500);
    }
    await expect(inputDetalle(page, 'Cuenta').first(), `No quedó la cuenta ${cuenta} en la línea`)
        .toHaveValue(new RegExp(`^\\s*${cuenta}`), { timeout: 10000 });
}

/** Captura una línea (cuenta, detalle, débito o crédito) y espera que aparezca en el grid de líneas. */
async function agregarLinea(page, cuenta, debito, credito) {
    const antes = await filasDetalle(page).count();
    await elegirCuenta(page, cuenta);
    const detalle = inputDetalle(page, 'Detalle');
    if (await detalle.count() && !(await detalle.first().getAttribute('readonly'))) {
        await escribir(detalle, DETALLE);
    }
    const campoValor = debito ? 'Debito' : 'Credito';
    await escribir(inputDetalle(page, campoValor), String(debito || credito));
    await page.keyboard.press('Enter');
    await page.waitForTimeout(1500);

    // Si con Enter no se agregó, se usa el botón de la columna de acción de la línea de captura
    if (await filasDetalle(page).count() <= antes) {
        const accion = page.locator('#gridConDocumentos_DetalleCaptura td.cdoc-col-accion')
            .locator('[role="button"], .dx-link, i').filter({ visible: true });
        if (await accion.count()) {
            await accion.first().click();
            await page.waitForTimeout(1500);
        }
    }
    await aceptarDialogoSiExiste(page, 1000);
    await expect.poll(() => filasDetalle(page).count(),
        { message: `No se agregó la línea de la cuenta ${cuenta} (${campoValor} ${debito || credito})`, timeout: 10000 })
        .toBeGreaterThan(antes);
}

async function guardarDocumento(page) {
    await botonFormulario(page, 'Guardar').first().click();
    await page.waitForTimeout(3000);
    await aceptarDialogoSiExiste(page);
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
    const eliminar = formulario(page).locator('[role="button"][aria-label="Eliminar"], #BtnEliminarConDocumento')
        .filter({ visible: true });
    await expect(eliminar.first(), 'No apareció el botón Eliminar en el documento guardado').toBeVisible({ timeout: 10000 });
    await eliminar.first().click();
    await expect(btnConfirmarDialogo(page).first(), 'No pidió confirmación para eliminar el documento')
        .toBeVisible({ timeout: 10000 });
    await btnConfirmarDialogo(page).first().click();
    await page.waitForTimeout(2000);
    await aceptarDialogoSiExiste(page);
}

async function cerrarDocumentos(page) {
    await page.keyboard.press('Escape').catch(() => undefined);
    await cerrarPestana360(page);
    await aceptarDialogoSiExiste(page, 3000);
}

async function ejecutarPruebaDocumentos(page, config) {
    await ingresarAplicacion(page, config);

    // 1. Crear
    await abrirDocumentos(page);
    await nuevoDocumento(page);
    await agregarLinea(page, CUENTA_DEBITO, VALOR_1, 0);
    await agregarLinea(page, CUENTA_CREDITO, 0, VALOR_1);
    await validarCuadrado(page, VALOR_1, 'Al crear');
    const numero = await guardarDocumento(page);
    await cerrarDocumentos(page);

    let eliminado = false;
    try {
        // 2. Modificar: se agrega otro par débito/crédito
        await abrirDocumentos(page);
        await abrirDocumento(page, numero);
        await validarCuadrado(page, VALOR_1, 'Al abrir el documento guardado');
        const lineas = await filasDetalle(page).count();
        expect(lineas, 'El documento guardado no tiene las 2 líneas').toBe(2);
        await agregarLinea(page, CUENTA_DEBITO, VALOR_2, 0);
        await agregarLinea(page, CUENTA_CREDITO, 0, VALOR_2);
        await guardarDocumento(page);
        await cerrarDocumentos(page);

        // 3. Validar el cambio y eliminar
        await abrirDocumentos(page);
        await abrirDocumento(page, numero);
        await validarCuadrado(page, VALOR_1 + VALOR_2, 'Después de modificar');
        expect(await filasDetalle(page).count(), 'El documento modificado no tiene las 4 líneas').toBe(4);
        await eliminarDocumento(page);
        eliminado = true;
        await cerrarDocumentos(page);
    } finally {
        if (!eliminado) {
            // Si algo falló, se intenta no dejar el documento de prueba
            await (async () => {
                if (!(await existe(formulario(page)))) await abrirDocumentos(page);
                await abrirDocumento(page, numero);
                await eliminarDocumento(page);
                await cerrarDocumentos(page);
            })().catch(() => undefined);
        }
    }
    await cerrarSesion360(page);
}

test.describe('Prueba Documentos Contable - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testContableConfig.pagina);
    });

    test('Prueba Documentos Test Hgi360 contable - Test Hgi360', async ({ page }) => {
        await ejecutarPruebaDocumentos(page, testContableConfig);
    });
});
