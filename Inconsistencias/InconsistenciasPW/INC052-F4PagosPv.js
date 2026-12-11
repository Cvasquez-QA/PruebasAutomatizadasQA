import { test, expect } from '@playwright/test';
import { cerrarSesion360, existe, ingresarAplicacion } from '../../Funciones/HelpersHgi360PW.js';
import { abrirPuntoDeVenta360, salirPuntoDeVenta360 } from '../../Funciones/HelpersPos360PW.js';
import { testHappgiPosConfig, testPosWebConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';

/** Campos de Movimientos Pagos (desde el Punto de Venta) cuya lupa (F4) debe mostrar datos. */
const CAMPOS_F4_PAGOS = [
    '#txtDocumento_Pago_Transaccion_1',
    '#txtDocumento_Pago_TipoCartera_1',
    '#txtDocumento_Pago_Concepto_1',
    '#txtDocumento_Pago_Naturaleza_1',
    '#txtDocPago_Banco_FormaPago_1',
    '#txtDocPago_Banco_Banco_1',
    '#txtDocPago_Banco_Naturaleza_1'
];

async function ejecutarPrueba360(page, config) {
    await ingresarAplicacion(page, config);
    await abrirPuntoDeVenta360(page);
    await page.locator('#BtnPuntoDeVenta_Movimientos').filter({ visible: true }).click({ timeout: 15000 });
    const financieros = page.locator('.dx-overlay-content').filter({ visible: true }).filter({ hasText: 'Movimientos Financieros' });
    if (await existe(financieros, 8000)) {
        const listas = financieros.locator('.dx-lookup-field, .dx-selectbox .dx-dropdowneditor-input-wrapper');
        const total = await listas.count();
        const vacias = [];
        for (let i = 0; i < total; i++) {
            const etiqueta = (await financieros.locator('.dx-lookup, .dx-selectbox').nth(i).locator('..').innerText()).split('\n')[0].trim();
            await listas.nth(i).click();
            const opciones = page.locator('.dx-overlay-content').filter({ visible: true }).locator('.dx-list-item');
            if (!(await existe(opciones.first(), 8000))) {
                vacias.push(etiqueta || `lista ${i + 1}`);
            }
            await page.keyboard.press('Escape');
            await page.waitForTimeout(800);
        }
        expect(total, 'El popup Movimientos Financieros no tiene listas').toBeGreaterThan(0);
        expect(vacias.join(', '), `Listas sin información en Movimientos Financieros: ${vacias.join(', ')}`).toBe('');
        await financieros.locator('.dx-button').filter({ visible: true }).filter({ hasText: /^\s*Cancelar\s*$/ }).last().click();
        await salirPuntoDeVenta360(page);
        await cerrarSesion360(page);
        return;
    }
    await page.locator('[title="Movimientos Pagos"], .dx-list-item').filter({ visible: true })
        .filter({ hasText: /Movimientos Pagos/i }).nth(0).click();
    await page.waitForTimeout(3000);
    for (const campo of CAMPOS_F4_PAGOS) {
        const lupa = page.locator(`${campo} .dx-icon-search`).filter({ visible: true });
        await expect(lupa.first(), `No está la lupa de ${campo}`).toBeAttached({ timeout: 15000 });
        await lupa.click();
        await expect(page.locator('[id^="modal_F4_"] tr.dx-data-row').filter({ visible: true }).first(),
            `No está información en la grid del F4 de ${campo}`).toBeAttached({ timeout: 15000 });
        await page.keyboard.press('Escape');
        await page.waitForTimeout(1000);
        const filasF4 = page.locator('[id^="modal_F4_"] tr.dx-data-row').filter({ visible: true });
        const cerrarF4 = page.locator('[id^="modal_F4_"]').filter({ visible: true }).locator('[aria-label="Cerrar"], .dx-closebutton, button');
        if (await filasF4.count() && await cerrarF4.count()) {
            await cerrarF4.nth(0).click();
            await page.waitForTimeout(1000);
        }
    }
    const cerrarPagos = page.locator('[title="Cerrar"] .dx-icon-close, [aria-label="Cerrar"]').filter({ visible: true });
    if (await cerrarPagos.count()) {
        await cerrarPagos.nth(0).click();
        await page.waitForTimeout(1000);
    }
    await salirPuntoDeVenta360(page);
    await cerrarSesion360(page);
}

test.describe('Prueba INC052 - Test Hgi360 Pos', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPosWebConfig.pagina);
    });

    test('Prueba INC052 Campos para busqueda con F4 - Test Hgi360 Pos', async ({ page }) => {
        await ejecutarPrueba360(page, testPosWebConfig);
    });
});

// [02-nov-2026] Comentado: solo se corren las pruebas en ambientes de test (test.hgi360.com / test.happgi.com).
// test.describe('Prueba INC052 Hgi360 Pos', () => { ... hgiPosConfig ... });
// test.describe('Prueba INC052 offline', () => { ... offPosConfig ... });

test.describe.skip('Prueba INC052 testhappgi', () => {
    test('Prueba INC052 Campos para busqueda con F4 testhappgi', async ({ page }) => {
        await page.goto(testHappgiPosConfig.pagina);
        // Pendiente: migrar validarF4Pagos / HelpersHappgi con HelpersHappgiPW cuando exista.
    });
});