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
 * [11-dic-2026] Lista (#BtnNuevoConDocumento) → formulario (#PnlGestionConDocumentos).
 * Tras elegir comprobante se guarda el encabezado. Si el documento queda guardado se elimina al final.
 */

const CUENTA = '11050501';
const COMPROBANTE = '09';
const COMPROBANTE_TEXTO = '09 - CAJA MENOR';
const RADIO_MODO = '#TxtPrm_General_IntModoGral .dx-radiobutton';

const LOOKUP_COMPROBANTE = '#ConDocumento_Gestion_Comprobante';
const listaNuevo = page => page.locator('#BtnNuevoConDocumento').filter({ visible: true });
const campoComprobante = page => page.locator(`${LOOKUP_COMPROBANTE} .dx-lookup-field`).filter({ visible: true });
const numeroDocumento = page => page.locator('#txtConDocumentoGestion .dx-texteditor-input').filter({ visible: true });
const btnGuardarDoc = page => page.locator('#BtnGuardarConDocumento span').filter({ hasText: 'Guardar', visible: true });
const btnEliminarDoc = page => page.locator('#PnlGestionConDocumentos span').filter({ hasText: 'Eliminar', visible: true });
const campoDetalle = (page, nombre) => page.locator(
    `#txtConDocumento_Detalle_${nombre}, #txtConDocumento_Detalle_${nombre}_cursor_1`
).filter({ visible: true });
const inputDetalle = (page, nombre) => campoDetalle(page, nombre).locator('.dx-texteditor-input');
const buscarCuenta = page => campoDetalle(page, 'Cuenta').locator('[role="button"][aria-label="Buscar"], .dx-icon-search');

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

async function nuevoDocumentoContable(page) {
    await expect(listaNuevo(page).first(), 'No apareció BtnNuevoConDocumento en la lista de Documentos Contable')
        .toBeVisible({ timeout: 20000 });
    const icono = listaNuevo(page).locator('.dx-icon.dx-icon-add');
    if (await icono.count()) {
        await icono.first().click();
    } else {
        await listaNuevo(page).first().click();
    }
    await page.waitForTimeout(2000);
    await expect(campoComprobante(page).first(), 'No se abrió el formulario tras BtnNuevoConDocumento')
        .toBeVisible({ timeout: 15000 });
    await elegirEnLookup360(page, LOOKUP_COMPROBANTE, COMPROBANTE_TEXTO, COMPROBANTE);
    await expect(btnGuardarDoc(page).first(), 'No está Guardar del documento').toBeVisible({ timeout: 10000 });
    await btnGuardarDoc(page).first().click();
    await page.waitForTimeout(2500);
    if (await existe(btnConfirmarDialogo(page), 2000)) {
        await btnConfirmarDialogo(page).first().click();
    }
    await expect(inputDetalle(page, 'Cuenta').first(),
        `No se habilitó el detalle tras elegir el comprobante ${COMPROBANTE}`).toBeVisible({ timeout: 15000 });
}

async function seleccionarCuentaDetalle(page) {
    if (await buscarCuenta(page).count()) {
        await buscarCuenta(page).first().click();
        const popup = page.locator('.dx-popup-content, .dx-overlay-content').filter({ visible: true });
        const cuentaEnPopup = popup.locator('td').filter({ hasText: textoExacto(CUENTA) });
        if (!(await existe(cuentaEnPopup, 4000))) {
            const filtro = popup.locator('.dx-datagrid-search-panel .dx-texteditor-input, .dx-texteditor-input')
                .filter({ visible: true });
            if (await filtro.count()) {
                await escribir(filtro.first(), CUENTA);
                await page.waitForTimeout(2000);
            }
        }
        if (await existe(cuentaEnPopup, 10000)) {
            await cuentaEnPopup.first().dblclick();
        } else {
            await page.keyboard.press('Escape');
            await escribir(inputDetalle(page, 'Cuenta'), CUENTA);
            await page.keyboard.press('Enter');
        }
    } else {
        await escribir(inputDetalle(page, 'Cuenta'), CUENTA);
        await page.keyboard.press('Enter');
    }
    await page.waitForTimeout(2000);
    await expect(inputDetalle(page, 'Cuenta').first(), `No quedó la cuenta ${CUENTA} en la línea del detalle`)
        .toHaveValue(new RegExp(`^\\s*${CUENTA}`), { timeout: 10000 });
}

async function limpiarDocumento(page) {
    const numero = await numeroDocumento(page).first().inputValue().catch(() => '');
    if (numero && await btnEliminarDoc(page).count()) {
        await btnEliminarDoc(page).first().click();
        const confirmar = page.locator('button').filter({ hasText: 'Eliminar', visible: true });
        if (await existe(confirmar, 10000)) {
            await confirmar.first().click();
        } else if (await existe(btnConfirmarDialogo(page), 3000)) {
            await btnConfirmarDialogo(page).first().click();
        }
        await page.waitForTimeout(2000);
    }
    await page.keyboard.press('Escape').catch(() => undefined);
    await cerrarPestana360(page);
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

        await inputDetalle(page, 'Tercero').first().click();
        await inputDetalle(page, 'Tercero').first().dblclick();
        await inputDetalle(page, 'Sucursal').first().dblclick();
        await page.waitForTimeout(1000);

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
