import { test, expect } from '@playwright/test';
import { cerrarSesion360, ingresarAplicacion } from '../../../../../../Funciones/HelpersHgi360PW.js';
import { abrirOpcionNomina360, sinErrorNomina360, validarPantallaNomina360 } from '../../../../../../Funciones/HelpersPantallasNomina360PW.js';
import { testGourmetConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * POS Gourmet > Movimientos > Movimientos de Caja y Punto de Venta (táctil). Revisado en vivo el 14-dic-2026 (empresa 8902, AutGourmet).
 * Prueba de humo: Movimientos de Caja abre y muestra caja, usuario y los botones Abrir, Retiro parcial y Cerrar (no los pulsa).
 * Punto de Venta abre la ventana "Ingreso al punto de venta táctil" con establecimiento y usuario y se sale con Cancelar
 * (Cancelar cierra la pestaña); no entra al punto de venta ni crea documentos.
 */
const MOVIMIENTOS_CAJA = {
    "modulo": "Movimientos",
    "opcion": "Movimientos de Caja",
    "titulo": "Consulte el estado de la caja",
    "elementos": [
        "#txtMovimientosCaja_StrIdCaja",
        "#txtMovimientosCaja_Usuario",
        "#BtnAbrirCajaMov",
        "#BtnRetiroParcialMov",
        "#BtnCerrarCajaMov"
    ]
};

const ELEMENTOS_PV = ['#modal_IngresoPVTactil', '#PVTactil_Establecimiento', '#PVTactil_Usuario', '#PVTactil_BtnIngresar', '#PVTactil_BtnCancelar'];

test.describe('Prueba Pantallas Caja y Punto de Venta Gourmet - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testGourmetConfig.pagina);
    });

    test('Prueba Pantallas Caja y Punto de Venta Gourmet - Test Hgi360', async ({ page }) => {
        await ingresarAplicacion(page, testGourmetConfig);
        await validarPantallaNomina360(page, MOVIMIENTOS_CAJA);

        await abrirOpcionNomina360(page, 'Movimientos', 'Punto de Venta', 'Movimientos');
        for (const selector of ELEMENTOS_PV) {
            await expect(page.locator(selector).filter({ visible: true }).first(),
                `Punto de Venta: no apareció ${selector}`).toBeVisible({ timeout: 30000 });
        }
        await expect(page.locator('#modal_IngresoPVTactil').filter({ visible: true }).first()).toContainText('Ingreso al punto de venta');
        await sinErrorNomina360(page, 'Punto de Venta');
        await page.locator('#PVTactil_BtnCancelar').filter({ visible: true }).first().click();
        await expect(page.locator('#PVTactil_BtnIngresar').filter({ visible: true }), 'Punto de Venta: Cancelar no cerró la ventana').toHaveCount(0, { timeout: 15000 });

        await cerrarSesion360(page);
    });
});
