import { test, expect } from '@playwright/test';
import {
    abrirHerramientas360,
    abrirMovimientos360,
    btnConfirmarDialogo,
    cerrarPestana360,
    cerrarSesion360,
    elegirEnLookup360,
    escribir,
    existe,
    ingresarAplicacion,
    textoExacto
} from '../../Funciones/HelpersHgi360PW.js';
import { testContableConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * INC123 - Parámetros > General: el modo contable Mixto debe estar activo; si no, se activa.
 * Luego en Contable > Movimientos > Documentos, al elegir la cuenta 11050501 en el detalle,
 * el campo Tercero no es editable y el campo Sucursal sí lo es (test.hgi360.com, AutContable).
 *
 * [11-dic-2026] El formulario de Documentos Contable es el nuevo (React): encabezado con Comprobante,
 * Documento y Fecha (#ConDocumento_Gestion_Comprobante, #txtConDocumentoGestion) y la línea de captura
 * con celdas #txtConDocumento_Detalle_<Campo> (sin _cursor_1). Ya no tiene Transacción/Tercero/Clase/Sucursal
 * en el encabezado; por eso la prueba fallaba con "No se abrió el formulario" aunque el formulario sí salía.
 * Si el documento queda guardado se elimina al final.
 */

const CUENTA = '11050501';
const COMPROBANTE = '09'; // 09 - CAJA MENOR
const RADIO_MODO = '#TxtPrm_General_IntModoGral .dx-radiobutton';

const LOOKUP_COMPROBANTE = '#ConDocumento_Gestion_Comprobante';
const formulario = page => page.locator('#PnlGestionConDocumentos').filter({ visible: true });
const campoComprobante = page => page.locator(`${LOOKUP_COMPROBANTE} .dx-lookup-field`).filter({ visible: true });
const numeroDocumento = page => page.locator('#txtConDocumentoGestion .dx-texteditor-input').filter({ visible: true });
const botonFormulario = (page, texto) => formulario(page)
    .locator(`[role="button"][aria-label="${texto}"], #Btn${texto}ConDocumento`)
    .filter({ visible: true });

/** Celda de la línea de captura (formulario nuevo) o de la línea 1 (formulario anterior). */
const campoDetalle = (page, nombre) => page.locator(
    `#txtConDocumento_Detalle_${nombre}, #txtConDocumento_Detalle_${nombre}_cursor_1`
).filter({ visible: true });
const buscarCuenta = page => campoDetalle(page, 'Cuenta').locator('[role="button"][aria-label="Buscar"], .dx-icon-search');

/** true si el widget DevExtreme está en solo lectura o deshabilitado. */
async function esSoloLectura(locator) {
    const nodo = locator.first();
    if (!(await nodo.count())) {
        return null;
    }
    return nodo.evaluate(el => {
        if (el.classList.contains('dx-state-readonly') || el.classList.contains('dx-state-disabled')) {
            return true;
        }
        if (el.getAttribute('aria-disabled') === 'true' || el.getAttribute('aria-readonly') === 'true') {
            return true;
        }
        const input = el.querySelector('.dx-texteditor-input');
        if (input) {
            if (input.hasAttribute('readonly') || input.hasAttribute('disabled')) {
                return true;
            }
            if (input.getAttribute('aria-readonly') === 'true' || input.getAttribute('aria-disabled') === 'true') {
                return true;
            }
        }
        return false;
    });
}

/** true cuando el botón Buscar de la cuenta en la línea de captura está habilitado. */
async function detalleHabilitado(page, timeout) {
    const boton = buscarCuenta(page).first();
    const inicio = Date.now();
    do {
        if (await boton.count()) {
            const habilitado = await boton.evaluate(el => {
                const btn = el.closest('[role="button"]') || el;
                return btn.getAttribute('aria-disabled') !== 'true' && !btn.classList.contains('dx-state-disabled');
            }).catch(() => false);
            if (habilitado) {
                return true;
            }
        }
        await page.waitForTimeout(500);
    } while (Date.now() - inicio < timeout);
    return false;
}

/** Si el modo no es Mixto, lo selecciona, guarda y acepta la confirmación. */
async function asegurarModoMixto(page) {
    await abrirHerramientas360(page, 'Parámetros');
    await expect(page.locator('[id^="tabs_parametros_"]').first(), 'No cargó Parámetros')
        .toBeAttached({ timeout: 20000 });
    await page.locator('#BtnEditar_btn, #BtnEditar').filter({ visible: true }).first().click();
    await page.waitForTimeout(2000);

    let radios = page.locator(RADIO_MODO).filter({ visible: true });
    if (!(await radios.count())) {
        const pestanas = page.locator('[id^="tabs_parametros_"]').filter({ visible: true });
        const total = await pestanas.count();
        for (let i = 0; i < total && !(await radios.count()); i++) {
            await pestanas.nth(i).click();
            await page.waitForTimeout(1000);
            radios = page.locator(RADIO_MODO).filter({ visible: true });
        }
    }
    await expect(radios.first(), 'No aparecieron los radios de modo contable en Parámetros > General')
        .toBeVisible({ timeout: 15000 });

    const mixto = radios.filter({ hasText: 'Mixto' }).first();
    await expect(mixto, 'No está la opción Mixto en Modo Contable').toBeAttached();
    const yaMixto = await mixto.evaluate(el => el.classList.contains('dx-radiobutton-checked'));
    if (!yaMixto) {
        await mixto.click();
        await page.locator('#BtnGuardar_btn, #BtnGuardar').filter({ visible: true }).first().click();
        await expect(btnConfirmarDialogo(page).first(), 'No apareció la confirmación al guardar Parámetros')
            .toBeVisible({ timeout: 15000 });
        await btnConfirmarDialogo(page).first().click();
        await page.waitForTimeout(2000);
    }
    await cerrarPestana360(page);
}

/** Contable > Movimientos > Documentos: deja el formulario en un documento nuevo con el comprobante elegido. */
async function nuevoDocumentoContable(page) {
    await expect(formulario(page).first(), 'No cargó el formulario de Movimientos > Documentos (Contable)')
        .toBeVisible({ timeout: 20000 });
    const nuevo = botonFormulario(page, 'Nuevo');
    if (await nuevo.count()) {
        await nuevo.first().click();
        await page.waitForTimeout(1000);
    }
    await expect(campoComprobante(page).first(), 'No apareció el campo Comprobante en el documento contable')
        .toBeVisible({ timeout: 15000 });
    await elegirEnLookup360(page, LOOKUP_COMPROBANTE, COMPROBANTE, COMPROBANTE);
    await page.waitForTimeout(1500);

    // La línea de captura se habilita al elegir el comprobante; si no, se intenta con Nuevo y luego Guardar.
    if (!(await detalleHabilitado(page, 8000)) && await nuevo.count()) {
        await nuevo.first().click();
        await page.waitForTimeout(1500);
    }
    if (!(await detalleHabilitado(page, 5000))) {
        await botonFormulario(page, 'Guardar').first().click();
        await page.waitForTimeout(3000);
        if (await existe(btnConfirmarDialogo(page), 2000)) {
            await btnConfirmarDialogo(page).first().click();
        }
    }
    expect(await detalleHabilitado(page, 15000),
        `No se habilitó la línea del detalle (Buscar cuenta) después de elegir el comprobante ${COMPROBANTE}`).toBe(true);
}

async function seleccionarCuentaDetalle(page) {
    await buscarCuenta(page).first().click();
    const popup = page.locator('.dx-popup-content, .dx-overlay-content').filter({ visible: true });
    const cuentaEnPopup = popup.locator('td').filter({ hasText: textoExacto(CUENTA) });

    if (!(await existe(cuentaEnPopup, 4000))) {
        // El plan de cuentas es largo: se filtra por la cuenta si el buscador tiene caja de búsqueda
        const filtro = popup.locator('.dx-datagrid-search-panel .dx-texteditor-input, .dx-texteditor-input').filter({ visible: true });
        if (await filtro.count()) {
            await escribir(filtro.first(), CUENTA);
            await page.waitForTimeout(2000);
        }
    }
    if (await existe(cuentaEnPopup, 10000)) {
        await cuentaEnPopup.first().dblclick();
    } else {
        // Sin buscador: se escribe la cuenta directamente en la celda
        await page.keyboard.press('Escape');
        await escribir(campoDetalle(page, 'Cuenta').locator('.dx-texteditor-input'), CUENTA);
        await page.keyboard.press('Enter');
    }
    await page.waitForTimeout(2000);

    await expect(campoDetalle(page, 'Cuenta').locator('.dx-texteditor-input').first(),
        `No quedó la cuenta ${CUENTA} en la línea del detalle`).toHaveValue(new RegExp(`^\\s*${CUENTA}`), { timeout: 10000 });
}

/** Deja el formulario sin el documento de prueba: si quedó guardado lo elimina; si no, solo cierra. */
async function limpiarDocumento(page) {
    const eliminar = botonFormulario(page, 'Eliminar');
    const numero = await numeroDocumento(page).first().inputValue().catch(() => '');
    if (numero && await eliminar.count()) {
        await eliminar.first().click();
        if (await existe(btnConfirmarDialogo(page), 10000)) {
            await btnConfirmarDialogo(page).first().click();
        }
        await page.waitForTimeout(2000);
    }
    await page.keyboard.press('Escape').catch(() => undefined);
    await cerrarPestana360(page);
    // Si avisa que hay cambios sin guardar, se acepta cerrar
    if (await existe(btnConfirmarDialogo(page), 3000)) {
        await btnConfirmarDialogo(page).first().click();
    }
}

async function ejecutarPrueba(page, config) {
    await ingresarAplicacion(page, config);
    await asegurarModoMixto(page);

    await abrirMovimientos360(page, 'Documentos');
    await expect(page.locator('.erp-page-skeleton-toolbar').filter({ visible: true }))
        .toHaveCount(0, { timeout: 20000 });

    try {
        await nuevoDocumentoContable(page);
        await seleccionarCuentaDetalle(page);

        const tercero = campoDetalle(page, 'Tercero');
        const sucursal = campoDetalle(page, 'Sucursal');
        await expect(tercero.first(), 'No está el campo Tercero en el detalle del documento')
            .toBeAttached({ timeout: 10000 });
        await expect(sucursal.first(), 'No está el campo Sucursal en el detalle del documento')
            .toBeAttached({ timeout: 10000 });

        // Los campos cambian de estado unos instantes después de elegir la cuenta
        await expect.poll(() => esSoloLectura(sucursal),
            { message: `Con la cuenta ${CUENTA} el campo Sucursal debería ser editable`, timeout: 10000 }).toBe(false);
        expect(await esSoloLectura(tercero), `Con la cuenta ${CUENTA} el campo Tercero debería NO ser editable`).toBe(true);
    } finally {
        await limpiarDocumento(page).catch(() => undefined);
    }

    await cerrarSesion360(page);
}

test.describe('INC123 Mixto Tercero/Sucursal en Documentos Contable - Test Hgi360 Contable', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testContableConfig.pagina);
    });

    test('INC123 Mixto Tercero no editable y Sucursal editable - Test Hgi360 Contable', async ({ page }) => {
        await ejecutarPrueba(page, testContableConfig);
    });
});
