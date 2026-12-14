import { expect } from '@playwright/test';
import { cerrarPestana360, existe, textoExacto } from './HelpersHgi360PW.js';

/**
 * Pantallas de Nómina 360 (test.hgi360.com, AutNomina) revisadas en vivo el 14-dic-2026 en la empresa 8902.
 * Pruebas de humo: abren la opción del menú, validan que cargue la pantalla y sus controles principales y que el ERP
 * no muestre errores. No ejecutan procesos ni generan archivos (Liquidar, Cargar, Generar plano, etc.).
 */

const panelActivo = page => page.locator('.shell-tab-pane.is-active').filter({ visible: true });

/** Falla si el ERP mostró un toast de error o un mensaje de error del formulario. */
export async function sinErrorNomina360(page, contexto) {
    const error = page.locator('.erp-toast[data-type="error"], .erp-form-error__text').filter({ visible: true });
    if (await existe(error, 1500)) {
        expect(false, `${contexto}: ${(await error.first().innerText()).trim()}`).toBeTruthy();
    }
}

/**
 * Abre <modulo> > <opcion> del menú de tarjetas. tarjeta (opcional) es el título de la tarjeta cuando el nombre
 * de la opción se repite (p. ej. Herramientas tiene "Parámetros" en Administración y en Autogestión).
 */
export async function abrirOpcionNomina360(page, modulo, opcion, tarjeta = null) {
    const boton = page.locator('#ErpSidebarModulos span').filter({ hasText: textoExacto(modulo) });
    await expect(boton.first(), `No apareció el módulo ${modulo} en el menú lateral`).toBeAttached({ timeout: 30000 });
    let tarjetas = page.locator('#ErpMenuCardGrid article');
    if (tarjeta) {
        tarjetas = tarjetas.filter({ has: page.locator('.erp-menu-card-title').filter({ hasText: textoExacto(tarjeta) }) });
    }
    const destino = tarjetas.locator('.erp-menu-child-text').filter({ hasText: textoExacto(opcion) });
    for (let intento = 0; intento < 3; intento++) {
        await boton.first().click();
        if (await existe(destino, 15000)) break;
    }
    if (!await existe(destino.filter({ visible: true }), 1000)) {
        const verMas = destino.first().locator('xpath=ancestor::article[1]').locator('.erp-menu-card-vermas');
        if (await existe(verMas)) await verMas.first().click();
    }
    await expect(destino.filter({ visible: true }).first(),
        `No se encontró "${opcion}"${tarjeta ? ` (${tarjeta})` : ''} en el menú ${modulo}`).toBeVisible({ timeout: 8000 });
    await destino.filter({ visible: true }).first().click();
}

/**
 * p = { modulo, opcion, tarjeta?, titulo?, elementos: ['#Id', ...] }
 * Abre la pantalla, valida el título (texto del panel) y que cada elemento esté visible, y la cierra.
 */
export async function validarPantallaNomina360(page, p) {
    await abrirOpcionNomina360(page, p.modulo, p.opcion, p.tarjeta);
    for (const selector of p.elementos) {
        await expect(page.locator(selector).filter({ visible: true }).first(),
            `${p.opcion}: no apareció ${selector}`).toBeVisible({ timeout: 20000 });
    }
    if (p.titulo) {
        await expect(panelActivo(page).first(), `${p.opcion}: no se ve "${p.titulo}"`).toContainText(p.titulo, { timeout: 10000 });
    }
    if (p.despues) await p.despues(page);
    await sinErrorNomina360(page, p.opcion);
    await cerrarPestana360(page);
    await page.waitForTimeout(1000);
}

/** Abre un lookup (dx-lookup) del panel activo y elige la opción; filtro escribe en el buscador de la lista. */
export async function elegirEnLookupNomina360(page, selector, opcion, filtro = null) {
    await page.locator(`${selector} .dx-lookup-field, ${selector}.dx-lookup-field`).filter({ visible: true }).first().click();
    const overlay = page.locator('.dx-overlay-content').filter({ visible: true });
    if (filtro !== null) {
        const buscar = overlay.locator('input').filter({ visible: true }).first();
        await expect(buscar, `No se abrió la lista de ${selector}`).toBeVisible({ timeout: 10000 });
        await buscar.fill(String(filtro));
        await page.waitForTimeout(2000);
    }
    const item = overlay.locator('.dx-list-item').filter({ hasText: opcion }).first();
    await expect(item, `No apareció "${opcion}" en ${selector}`).toBeVisible({ timeout: 15000 });
    await item.click();
    await page.waitForTimeout(1500);
}

/**
 * Reportes de Nómina con lista de plantillas ([id$=_SlbListaPlantillas]): genera cada plantilla y valida que el grid
 * responda (filas o "No se encontraron datos") sin error. conDatos: plantillas que deben traer filas en 8902.
 */
export async function generarReportesNomina360(page, opcion, plantillas, conDatos = [], tarjeta = null) {
    await abrirOpcionNomina360(page, 'Reportes', opcion, tarjeta);
    const panel = panelActivo(page);
    const lista = panel.locator('[id$="_SlbListaPlantillas"]');
    await expect(lista.first(), `No cargó la lista de plantillas de ${opcion}`).toBeVisible({ timeout: 20000 });
    for (const plantilla of plantillas) {
        await lista.first().click();
        const item = page.locator('.dx-overlay-content').filter({ visible: true }).locator('.dx-list-item')
            .filter({ hasText: textoExacto(plantilla) });
        await expect(item.first(), `No existe la plantilla ${plantilla} en ${opcion}`).toBeVisible({ timeout: 10000 });
        await item.first().click();
        await page.waitForTimeout(1500);
        await panel.locator('[id$="_BtnGenerar"]').first().click();
        await page.waitForTimeout(3000);
        const grid = panel.locator('[id$="_GridReportes"]');
        const filas = grid.locator('tr.dx-data-row, tr.dx-group-row');
        if (conDatos.includes(plantilla)) {
            await expect(filas.first(), `${opcion} > ${plantilla} no trajo filas`).toBeAttached({ timeout: 60000 });
        } else {
            await expect.poll(async () => (await filas.count()) > 0 || /No se encontraron datos/i.test(await grid.first().innerText()),
                { message: `${opcion} > ${plantilla} no respondió`, timeout: 60000 }).toBeTruthy();
        }
        await sinErrorNomina360(page, `${opcion} > ${plantilla}`);
    }
    await cerrarPestana360(page);
    await page.waitForTimeout(1000);
}
