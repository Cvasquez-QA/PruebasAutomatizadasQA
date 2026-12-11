import { test, expect } from '@playwright/test';
import {
    abrirMovimientos360,
    cerrarPestana360,
    cerrarSesion360,
    ingresarAplicacion,
    escribir,
    textoExacto,
    existe
} from '../../Funciones/HelpersHgi360PW.js';
import { testAdminConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * INC120 - Filtro "Entre" de la grid de Documentos (12-nov-2026).
 * En Movimientos > Documentos, al elegir "Entre" en el operador del filtro de la columna FECHA deben aparecer
 * los dos campos del rango (Inicio y Fin) y debe poder escribirse en ambos. Solo filtra: no abre ni guarda documentos.
 */

const COLUMNA = 'Fecha';
const FECHA_INICIO = '2026-11-01';
const FECHA_FIN = '2026-11-12';

async function celdaFiltro(page, titulo) {
    const grid = page.locator('[data-testid="ListagridDocumentos"], #ListagridDocumentos');
    const filaFiltro = grid.locator('tr.dx-datagrid-filter-row');
    const encabezado = grid.locator('.dx-header-row td').filter({ hasText: textoExacto(titulo) });
    await expect(encabezado.first(), `La grid de Documentos no tiene la columna ${titulo}`).toBeAttached({ timeout: 10000 });
    const indice = await encabezado.first().getAttribute('aria-colindex');
    return filaFiltro.locator(`td[aria-colindex="${indice}"]`);
}

async function ejecutarPrueba(page, config) {
    const grid = page.locator('[data-testid="ListagridDocumentos"], #ListagridDocumentos');
    const filaFiltro = grid.locator('tr.dx-datagrid-filter-row');
    const opcionEntre = page.locator('.dx-overlay-content').filter({ visible: true }).locator('.dx-menu-item').filter({ hasText: 'Entre' });
    const panelRango = page.locator('.dx-datagrid-filter-range-overlay .dx-overlay-content').filter({ visible: true });
    const camposRango = panelRango.locator('input.dx-texteditor-input');

    await ingresarAplicacion(page, config);
    await abrirMovimientos360(page, 'Documentos');
    await expect(page.locator('.erp-page-skeleton-toolbar').filter({ visible: true })).toHaveCount(0, { timeout: 20000 });
    await expect(filaFiltro, 'La grid de Documentos no mostró la fila de filtros').toBeVisible({ timeout: 20000 });

    const celda = await celdaFiltro(page, COLUMNA);
    const menu = celda.locator('.dx-menu-item-has-icon');
    await expect(menu.first(), `No se ve el operador del filtro de la columna ${COLUMNA}`).toBeVisible({ timeout: 10000 });
    for (let intento = 0; intento < 2 && !await existe(opcionEntre.first()); intento++) {
        await menu.first().click();
        await page.waitForTimeout(500);
    }
    await expect(opcionEntre.first(), `No apareció la opción "Entre" en el filtro de ${COLUMNA}`).toBeVisible({ timeout: 5000 });
    await opcionEntre.first().click();
    await expect(camposRango.nth(0), `El filtro "Entre" de ${COLUMNA} no mostró el campo Inicio`).toBeVisible({ timeout: 10000 });
    await expect(camposRango.nth(1), `El filtro "Entre" de ${COLUMNA} no mostró el campo Fin`).toBeVisible();
    await escribir(camposRango.nth(0), FECHA_INICIO);
    await escribir(camposRango.nth(1), FECHA_FIN);
    await expect(camposRango.nth(0), 'No quedó la fecha inicial del filtro "Entre"').toHaveValue(FECHA_INICIO);
    await expect(camposRango.nth(1), 'No quedó la fecha final del filtro "Entre"').toHaveValue(FECHA_FIN);
    await page.keyboard.press('Tab');
    await expect(celda, `La celda del filtro de ${COLUMNA} no muestra la fecha inicial`).toContainText(FECHA_INICIO, { timeout: 5000 });
    await expect(celda, `La celda del filtro de ${COLUMNA} no muestra la fecha final`).toContainText(FECHA_FIN);

    await cerrarPestana360(page);
    await cerrarSesion360(page);
}

test.describe('INC120 Filtro Entre grid documentos - Test Hgi360 Admin', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('INC120 Filtro Entre grid documentos - Test Hgi360 Admin', async ({ page }) => {
        await ejecutarPrueba(page, testAdminConfig);
    });
});