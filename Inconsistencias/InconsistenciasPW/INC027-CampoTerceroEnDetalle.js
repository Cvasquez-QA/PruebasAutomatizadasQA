import { test, expect } from '@playwright/test';
import { cerrarPestana360, cerrarSesion360, ingresarAplicacion, escribir, existe } from '../../Funciones/HelpersHgi360PW.js';
import {
    cargarDocumento360,
    eliminarDocumentoActual360,
    escribirProductoDocumento,
    esperarLineasDocumento,
    guardarDocumento360,
    nuevoDocumento360
} from '../../Funciones/HelpersDocumentos360PW.js';
import { testAdminConfig, testGourmetConfig, testPosWebConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * INC27 - La transacción INC027 tiene el campo Tercero en el detalle (test.hgi360.com, Movimientos > Documentos).
 * En la línea se ve el Tercero con su lupa, se elige 1000099598 y la línea queda grabada con ese tercero.
 * Se ejecuta en los módulos Administrativo, POS y POS Gourmet. El documento se elimina al final.
 */

const TERCERO = '1000099598';
const terceroLinea = page => page.locator('#txtDocumento_Detalle_Tercero_cursor_1');
const lupaTercero = page => page.locator('#txtDocumento_Detalle_Tercero_1 .dx-icon-search, #txtDocumento_Detalle_Tercero_cursor_1 .dx-icon-search').filter({ visible: true });

async function ejecutarPrueba(page, config) {
    await ingresarAplicacion(page, config);
    await nuevoDocumento360(page, 'INC027', 'INC027');
    await page.locator('#BtnGuardarDocumento_btn').filter({ visible: true }).click();
    await page.waitForTimeout(3000);
    const aviso = page.locator('.erp-toast[data-type="error"], .erp-toast[data-type="warning"], .swal2-popup, .erp-form-error__text').filter({ visible: true });
    const numeroDocumento = await page.locator('#txtDocumento .dx-texteditor-input').inputValue();
    if (!numeroDocumento && await existe(aviso, 2000)) {
        expect(false, `El encabezado no se guardó: ${(await aviso.nth(0).innerText()).replace(/\s+/g, ' ').trim()}`).toBeTruthy();
    }
    const numero = await guardarDocumento360(page);

    try {
        await escribirProductoDocumento(page, '010203');
        await expect(terceroLinea(page), 'No está el campo Tercero en el detalle').toBeVisible({ timeout: 10000 });
        await expect(lupaTercero(page), 'No está la lupa para buscar el tercero del detalle').toBeAttached();
        await lupaTercero(page).click();
        const fila = page.locator('.dx-overlay-content tr.dx-data-row').filter({ visible: true }).filter({ hasText: TERCERO });
        const buscar = page.locator('.dx-overlay-content .dx-datagrid-search-panel .dx-texteditor-input').filter({ visible: true });
        if (await existe(buscar, 8000)) {
            await escribir(buscar, TERCERO);
            await page.waitForTimeout(2000);
        }
        await expect(fila, `El buscador de terceros del detalle no muestra ${TERCERO}`).toBeAttached({ timeout: 10000 });
        await fila.nth(0).locator('td').filter({ hasText: TERCERO }).dblclick();
        await page.waitForTimeout(2000);
        if (!String(await terceroLinea(page).inputValue()).includes(TERCERO) && await existe(fila.filter({ visible: true }), 2000)) {
            await fila.nth(0).locator('td').filter({ hasText: TERCERO }).click();
            await page.keyboard.press('Enter');
            await page.waitForTimeout(1500);
            const aceptar = page.locator('.dx-overlay-content .dx-button').filter({ visible: true }).filter({ hasText: /Seleccionar|Aceptar/i });
            if (await existe(aceptar, 2000)) {
                await aceptar.nth(0).click();
                await page.waitForTimeout(1500);
            }
        }
        const valorTercero = await terceroLinea(page).inputValue();
        const textoOverlay = await existe(page.locator('.dx-overlay-content').filter({ visible: true }), 1000)
            ? (await page.locator('.dx-overlay-content').filter({ visible: true }).nth(-1).innerText()).replace(/\s+/g, ' ').slice(0, 200)
            : 'sin ventana abierta';
        expect(valorTercero, `No se seleccionó el tercero en la línea (ventana: ${textoOverlay})`).toContain(TERCERO);
        await page.locator('#txtDocumento_Detalle_Boton_1 .dx-icon-save').click();
        await esperarLineasDocumento(page, 1, 'No se grabó la línea');

        await cargarDocumento360(page, numero);
        const [linea] = await esperarLineasDocumento(page, 1, 'El documento recargado no tiene la línea');
        const tercero = Object.keys(linea).find(clave => clave.startsWith('tercero'));
        expect(tercero, `El detalle no tiene la columna Tercero (${Object.keys(linea).join(', ')})`).toBeTruthy();
        expect(linea[tercero], 'No se guardó el tercero seleccionado en la línea').toContain(TERCERO);
    } finally {
        const confirmar = page.locator('button.swal2-confirm').filter({ visible: true });
        if (await existe(confirmar, 2000)) {
            await confirmar.click();
        }
        await page.keyboard.press('Escape');
        await eliminarDocumentoActual360(page).catch(() => undefined);
    }
    await expect(page.locator('#txtDocumento .dx-texteditor-input'), `No se eliminó el documento ${numero}`).toHaveValue('');

    await cerrarPestana360(page);
    await cerrarSesion360(page);
}

test.describe('Prueba campo tercero en detalle Admin testerp', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('Prueba campo tercero en detalle testerp Admin', async ({ page }) => {
        await ejecutarPrueba(page, testAdminConfig);
    });
});

test.describe('Prueba campo tercero en detalle POS testerp', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPosWebConfig.pagina);
    });

    test('Prueba campo tercero en detalle testerp POS', async ({ page }) => {
        await ejecutarPrueba(page, testPosWebConfig);
    });
});

test.describe('Prueba campo tercero en detalle POS Gourmet testerp', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testGourmetConfig.pagina);
    });

    test('Prueba campo tercero en detalle testerp POS Gourmet', async ({ page }) => {
        await ejecutarPrueba(page, testGourmetConfig);
    });
});