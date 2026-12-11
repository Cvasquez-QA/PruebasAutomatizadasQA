import { test, expect } from '@playwright/test';
import { cerrarSesion360, ingresarAplicacion, existe } from '../../Funciones/HelpersHgi360PW.js';
import {
    abrirPuntoDeVenta360,
    agregarProductoPV,
    elegirTransaccionPV,
    limpiarTemporalPV,
    salirPuntoDeVenta360
} from '../../Funciones/HelpersPos360PW.js';
import { testPosWebConfig, testHappgiPosConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * En el Punto de Venta, al editar una línea, la lupa del Precio unitario abre la lista de precios y la lupa del
 * Tercero de la línea abre "Seleccionar Terceros". El temporal se limpia al final.
 */
async function ejecutarPrueba360(page, config) {
    const ventana = texto => page.locator('.dx-overlay-content, .modal-content, [role="dialog"]')
        .filter({ visible: true }).filter({ hasText: texto });
    await ingresarAplicacion(page, config);
    await abrirPuntoDeVenta360(page);
    await elegirTransaccionPV(page);
    await limpiarTemporalPV(page);
    try {
        await agregarProductoPV(page, '01', '1');
        await page.locator('tr.dx-data-row').filter({ visible: true }).filter({ hasText: 'INSUMOS' })
            .locator('[aria-label="Modificar producto"]').first().click({ timeout: 10000 });
        await page.waitForTimeout(1500);
        const lupaPrecio = page.locator('#txtPuntoDeVenta_Detalle_ValorUnitario_1 .dx-icon-find, #txtPuntoDeVenta_Detalle_ValorUnitario_1 .dx-icon-search')
            .filter({ visible: true }).first();
        await expect(lupaPrecio, 'No está la lupa del precio unitario en la línea').toBeAttached({ timeout: 10000 });
        await lupaPrecio.click();
        await expect(ventana('Seleccione una lista para aplicar el precio'), 'No se desplegó el modal de lista de precios')
            .toBeAttached({ timeout: 10000 });
        await page.keyboard.press('Escape');
        await page.waitForTimeout(1000);
        const lupaTercero = page.locator('#txtPuntoDeVenta_Detalle_Tercero_1 .dx-icon-search').filter({ visible: true });
        if (await existe(lupaTercero, 3000)) {
            await lupaTercero.click();
            await expect(ventana('Seleccionar Terceros'), 'No se despliega la modal de terceros').toBeAttached({ timeout: 10000 });
            await page.keyboard.press('Escape');
            await page.waitForTimeout(1000);
        }
    } finally {
        await limpiarTemporalPV(page);
        await salirPuntoDeVenta360(page);
    }
    await cerrarSesion360(page);
}

test.describe('Prueba INC060 POS - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPosWebConfig.pagina);
    });

    test('Prueba INC060 lupa precio unitario y tercero en detalle PV - Test Hgi360', async ({ page }) => {
        await ejecutarPrueba360(page, testPosWebConfig);
    });
});

test.describe.skip('Prueba INC060 happgi POS', () => {
    test('Prueba INC060 validar barra desplazamiento detalles PV HAPPGI', async ({ page }) => {
        await page.goto(testHappgiPosConfig.pagina);
        // Pendiente: migrar con HelpersHappgiPW cuando exista.
    });
});