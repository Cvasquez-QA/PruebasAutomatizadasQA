import { test, expect } from '@playwright/test';
import { abrirMovimientos360, cerrarPestana360, cerrarSesion360, elegirEnLookup360, escribir, existe, ingresarAplicacion } from '../../../../../../Funciones/HelpersHgi360PW.js';
import { sinErrorContable360 } from '../../../../../../Funciones/HelpersMaestrosContable360PW.js';
import { testContableConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Contable > Movimientos > Utilidades > Presupuesto. Grabado en vivo el 13-dic-2026 (empresa 8902).
 * Configuración: crea el presupuesto de la cuenta 1110 - BANCOS (Todos/Todos/Todos) por 1.200.000 repartido
 * con ÷12, lo edita a 2.400.000 y lo elimina. Mensajes: "Registro creado/actualizado/eliminado correctamente"
 * (.erp-toast__description); confirmación de eliminar .swal2-confirm ("¿Deseas eliminar el registro 1110?").
 * Análisis: elige la cuenta 1105 - CAJA, Consultar y valida que el indicador Presupuesto traiga valor.
 */
const CUENTA = '1110';
const CUENTA_TEXTO = '1110 - BANCOS';
const CUENTA_ANALISIS = '1105 - CAJA';

const popup = page => page.locator('.dx-overlay-content').filter({ hasText: 'Valores por periodo', visible: true });
const filaCuenta = page => page.locator('#presConGridConfig tr.dx-data-row').filter({ hasText: new RegExp(`^\\s*${CUENTA}\\s*\\(Todos\\)`), visible: true });
const toast = (page, texto) => page.locator('.erp-toast__description').filter({ hasText: texto });

async function refrescar(page) {
    await page.locator('#BtnRefreshPresupuesto').click();
    await page.waitForTimeout(2000);
}

async function eliminar(page) {
    await filaCuenta(page).first().locator('[aria-label="Eliminar"]').click();
    await page.locator('.swal2-popup button.swal2-confirm').filter({ visible: true }).click();
    await expect(toast(page, /eliminado correctamente/i).first(), 'No eliminó el presupuesto').toBeVisible({ timeout: 10000 });
    await refrescar(page);
    await expect(filaCuenta(page), `La cuenta ${CUENTA} sigue en el presupuesto`).toHaveCount(0, { timeout: 10000 });
}

async function llenarTotal(page, total, mes) {
    const input = popup(page).locator('#presCon_total input.dx-texteditor-input');
    await escribir(input, String(total));
    await popup(page).locator('#presCon_distribuirTotal').click();
    // Primer mes (Ene) después de repartir con ÷12
    await expect(popup(page).locator('.dx-numberbox input.dx-texteditor-input').nth(1), 'No repartió el total en los 12 meses')
        .toHaveValue(mes);
}

async function guardar(page, mensaje) {
    await popup(page).locator('[aria-label="Guardar (Ctrl + G)"]').click();
    await expect(toast(page, mensaje).first(), `No salió "${mensaje}"`).toBeVisible({ timeout: 10000 });
}

async function probar(page) {
    await abrirMovimientos360(page, 'Presupuesto');
    await expect(page.locator('#BtnNuevoPresupuesto'), 'No cargó Presupuesto').toBeVisible({ timeout: 20000 });
    if (await existe(filaCuenta(page), 3000)) await eliminar(page);

    // Crear
    await page.locator('#BtnNuevoPresupuesto').click();
    await expect(popup(page), 'No abrió el formulario de presupuesto').toBeVisible({ timeout: 10000 });
    await elegirEnLookup360(page, '#presCon_cuentaNiif', CUENTA_TEXTO, CUENTA);
    await llenarTotal(page, 1200000, '100.000,00');
    await guardar(page, /creado correctamente/i);
    await refrescar(page);
    await expect(filaCuenta(page).first(), 'No aparece el presupuesto creado').toContainText('1.200.000,00', { timeout: 10000 });

    // Editar
    await filaCuenta(page).first().locator('[aria-label="Editar"]').click();
    await expect(popup(page), 'No abrió la edición del presupuesto').toBeVisible({ timeout: 10000 });
    await llenarTotal(page, 2400000, '200.000,00');
    await guardar(page, /actualizado correctamente/i);
    await refrescar(page);
    await expect(filaCuenta(page).first(), 'No quedó editado el presupuesto').toContainText('2.400.000,00', { timeout: 10000 });

    // Eliminar
    await eliminar(page);

    // Análisis
    await page.locator('#li_PresCon_Analisis').click();
    await page.locator('#presCon_cuentas .dx-texteditor-input').click();
    const lista = page.locator('.dx-overlay-content').filter({ visible: true });
    await lista.locator('.dx-list-item').filter({ hasText: CUENTA_ANALISIS }).first().click();
    await lista.getByText('Aceptar', { exact: true }).click();
    await page.locator('#presCon_btnConsultar').click();
    await expect(page.locator('#presCon_k1'), 'El análisis no trajo el valor presupuestado').not.toHaveText(/^\s*—?\s*$/, { timeout: 15000 });
    await sinErrorContable360(page, 'Análisis de presupuesto');
    await cerrarPestana360(page);
}

test.describe('Prueba PRESUPUESTO - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testContableConfig.pagina);
    });

    test('Prueba PRESUPUESTO Test Hgi360 contable - Test Hgi360', async ({ page }) => {
        await ingresarAplicacion(page, testContableConfig);
        await probar(page);
        await cerrarSesion360(page);
    });
});
