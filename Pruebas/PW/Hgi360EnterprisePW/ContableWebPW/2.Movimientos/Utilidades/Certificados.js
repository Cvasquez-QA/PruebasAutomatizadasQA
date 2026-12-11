import { test, expect } from '@playwright/test';
import {
    abrirMovimientos360,
    btnConfirmarDialogo,
    cerrarPestana360,
    cerrarSesion360,
    escribir,
    existe,
    ingresarAplicacion
} from '../../../../../../Funciones/HelpersHgi360PW.js';
import { testContableConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Contable > Movimientos > Certificados (test.hgi360.com, AutContable).
 * [11-dic-2026] Consulta con filtros (vacío) y, con Todos, elimina un registro si hay filas.
 * Selectores estables: #txt_lista_CertificadosCon_Tercero/Cuenta, #BtnConsultarCertificadosCon,
 * #BtnEliminarCertificadosCon, #certificados-filtros, #PnlGestionCertificados.
 */

const TERCERO_FILTRO = '0 - GENERAL';
const CUENTA_FILTRO = '0 - Cuenta Inicial';

const panel = page => page.locator('#PnlGestionCertificados, #certificados-filtros').filter({ visible: true });
const filtroTercero = page => page.locator('#txt_lista_CertificadosCon_Tercero').filter({ visible: true });
const filtroCuenta = page => page.locator('#txt_lista_CertificadosCon_Cuenta').filter({ visible: true });
const btnConsultar = page => page.locator('#BtnConsultarCertificadosCon').filter({ visible: true });
const btnEliminar = page => page.locator('#BtnEliminarCertificadosCon').filter({ visible: true });
const sinDatos = page => panel(page).locator('span, div').filter({ hasText: /No se encontraron (datos|registros)/i });
const toastExito = page => page.locator('#root, .erp-toast, .dx-toast-message, .swal2-html-container')
    .filter({ visible: true }).filter({ hasText: /Registro\(s\) eliminado\(s\) con éxito/i });
const filasGrid = page => panel(page).locator('.dx-datagrid tr.dx-data-row').filter({ visible: true });

async function aceptarSiExiste(page, timeout = 3000) {
    const conf = page.locator('button.swal2-confirm, button')
        .filter({ hasText: /^(Eliminar|Aceptar|Sí|Si)$/i, visible: true });
    if (await existe(conf, timeout) || await existe(btnConfirmarDialogo(page), timeout)) {
        const btn = await conf.count() ? conf.first() : btnConfirmarDialogo(page).first();
        await btn.click();
        await page.waitForTimeout(1000);
    }
}

/** Abre el dropdown del filtro y elige una opción por texto (sin ids dx-*). */
async function elegirEnFiltroLista(page, contenedor, textoOpcion) {
    const icono = contenedor.locator('.dx-dropdowneditor-icon, .dx-lookup-field').filter({ visible: true });
    if (await icono.count()) {
        await icono.first().click();
    } else {
        await contenedor.click();
    }
    await page.waitForTimeout(1000);

    const overlay = page.locator('.dx-overlay-content').filter({ visible: true });
    const filtroOverlay = overlay.locator('.dx-texteditor-input').filter({ visible: true });
    if (await existe(filtroOverlay, 1500)) {
        await escribir(filtroOverlay.first(), String(textoOpcion).split(' ')[0]);
        await page.waitForTimeout(1500);
    }

    const opcion = overlay.locator('.dx-list-item, .dx-item-content, .dx-checkbox, span, div')
        .filter({ hasText: textoOpcion });
    await expect(opcion.first(), `No apareció la opción "${textoOpcion}" en el filtro`)
        .toBeVisible({ timeout: 15000 });
    await opcion.first().click();
    await page.waitForTimeout(800);

    const aceptar = overlay.locator('span, button, .dx-button').filter({ hasText: 'Aceptar', visible: true });
    if (await existe(aceptar, 1500)) {
        await aceptar.first().click();
        await page.waitForTimeout(500);
    }
}

async function abrirCertificados(page) {
    await abrirMovimientos360(page, 'Certificados');
    await expect(page.locator('.erp-page-skeleton-toolbar').filter({ visible: true })).toHaveCount(0, { timeout: 25000 });
    await expect(panel(page).first(), 'No cargó Movimientos > Certificados').toBeVisible({ timeout: 20000 });
    await expect(btnConsultar(page).first(), 'No está BtnConsultarCertificadosCon').toBeVisible({ timeout: 15000 });
}

async function consultar(page) {
    await btnConsultar(page).locator('span, div').filter({ hasText: 'Consultar' }).first().click();
    await page.waitForTimeout(3000);
}

async function ejecutarPruebaCertificados(page, config) {
    await ingresarAplicacion(page, config);
    await abrirCertificados(page);

    // 1. Filtros restrictivos → sin datos
    await elegirEnFiltroLista(page, filtroTercero(page), TERCERO_FILTRO);
    await elegirEnFiltroLista(page, filtroCuenta(page), CUENTA_FILTRO);
    await consultar(page);
    await expect(sinDatos(page).first(), 'Con GENERAL + Cuenta Inicial se esperaba el mensaje de sin datos')
        .toBeVisible({ timeout: 15000 });

    // 2. Volver a Todos / Todos y consultar
    await elegirEnFiltroLista(page, filtroTercero(page), 'Todos');
    await elegirEnFiltroLista(page, filtroCuenta(page), 'Todos');
    await consultar(page);

    // 3. Si hay filas: marcar una, eliminar y validar éxito
    if (await existe(filasGrid(page), 8000)) {
        const check = filasGrid(page).first().locator('.dx-checkbox-icon, .dx-select-checkbox').filter({ visible: true });
        await expect(check.first(), 'No hay checkbox en la fila del grid de certificados').toBeVisible();
        await check.first().click();
        await page.waitForTimeout(500);
        await expect(btnEliminar(page).first(), 'No está BtnEliminarCertificadosCon').toBeVisible({ timeout: 10000 });
        await btnEliminar(page).locator('span, div').filter({ hasText: 'Eliminar' }).first().click();
        const confirmar = page.locator('button').filter({ hasText: 'Eliminar', visible: true });
        await expect(confirmar.first(), 'No pidió confirmación para eliminar').toBeVisible({ timeout: 10000 });
        await confirmar.first().click();
        await page.waitForTimeout(2000);
        await aceptarSiExiste(page, 2000);
        await expect(toastExito(page).first(), 'No apareció el mensaje de eliminación exitosa')
            .toBeVisible({ timeout: 15000 });
    }

    await cerrarPestana360(page);
    await aceptarSiExiste(page, 2000);
    await cerrarSesion360(page);
}

test.describe('Prueba Certificados Contable - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testContableConfig.pagina);
    });

    test('Certificados Contable - consultar filtros y eliminar - Test Hgi360', async ({ page }) => {
        await ejecutarPruebaCertificados(page, testContableConfig);
    });
});
