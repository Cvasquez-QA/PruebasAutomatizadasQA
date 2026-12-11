import { test, expect } from '@playwright/test';
import {
    cerrarPestana360,
    cerrarSesion360,
    editarTransaccion360,
    guardarMaestro360,
    ingresarAplicacion,
    escribir,
    existe
} from '../../Funciones/HelpersHgi360PW.js';
import {
    eliminarDocumentoActual360,
    escribirProductoDocumento,
    guardarDocumento360,
    nuevoDocumento360,
    numeroDesdeTexto
} from '../../Funciones/HelpersDocumentos360PW.js';
import { testAdminConfig, testHappgiAdminConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * INC104 - TX 01QA con "Precio producto sugerido" y origen "Según cantidad": el valor unitario del 010203 cambia con
 * la cantidad (1 = 5.000, 2 = 200, 3 = 300). Deja la TX con esa configuración (igual que la prueba legacy).
 * El documento se elimina sin grabar líneas.
 */

const PRODUCTO = '010203';
const PRECIOS = [['1', 5000], ['2', 200], ['3', 300]];

async function elegirRadio(page, contenedor, texto) {
    const opcion = page.locator(`${contenedor} .dx-radiobutton`).filter({ hasText: texto });
    if (await existe(opcion.first(), 5000)) {
        await opcion.first().click();
        return;
    }
    const campo = page.locator(contenedor);
    await expect(campo.first(), `No está el campo ${contenedor}`).toBeAttached({ timeout: 10000 });
    const input = campo.locator('input.dx-texteditor-input');
    const actual = (await existe(input.first()) ? await input.first().inputValue() : await campo.first().innerText()) || '';
    if ((texto instanceof RegExp ? texto : new RegExp(texto, 'i')).test(actual)) {
        return;
    }
    await campo.locator('.dx-dropdowneditor-input-wrapper, .dx-lookup-field').first().click();
    const item = page.locator('.dx-overlay-content').filter({ visible: true }).locator('.dx-list-item').filter({ hasText: texto });
    await expect(item.first(), `No está la opción "${texto}" en ${contenedor}`).toBeAttached({ timeout: 10000 });
    await item.first().click();
}

async function ejecutarPrueba360(page, config) {
    const cantidad = page.locator('#txtDocumento_Detalle_Cantidad_cursor_1');
    const valorUnitario = page.locator('#txtDocumento_Detalle_ValorUnitario_cursor_1');

    await ingresarAplicacion(page, config);
    await editarTransaccion360(page, '01QA');
    const pestana = page.locator('[id^="tabs_documento_"]').filter({ visible: true }).filter({ hasText: /Inventario|Precio/i });
    if (!await existe(page.locator('#TxtTransaccion_Precio_Unitario').filter({ visible: true })) && await existe(pestana.first())) {
        await pestana.first().click();
        await page.waitForTimeout(1000);
    }
    await elegirRadio(page, '#TxtTransaccion_Precio_Unitario', 'Precio producto sugerido');
    await elegirRadio(page, '#TxtTransaccion_Origen_Precio_Unitario', /Seg[uú]n Cantidad/i);
    await guardarMaestro360(page, 'Transaccion');
    await cerrarPestana360(page);

    await nuevoDocumento360(page, '01QA', /^\s*01QA -/i);
    await guardarDocumento360(page);
    const obtenidos = [];
    try {
        await escribirProductoDocumento(page, PRODUCTO);
        for (const [cant] of PRECIOS) {
            await cantidad.click();
            await page.keyboard.press('Control+A');
            await page.keyboard.press('Backspace');
            await escribir(cantidad, cant);
            await page.keyboard.press('Enter');
            await page.waitForTimeout(2000);
            obtenidos.push(numeroDesdeTexto(await valorUnitario.inputValue()));
        }
    } finally {
        await eliminarDocumentoActual360(page);
        await cerrarPestana360(page);
    }
    const esperado = PRECIOS.map(([, precio]) => precio);
    expect(obtenidos, `Valor unitario por cantidad 1/2/3: obtenido ${obtenidos.join(' / ')}, esperado ${esperado.join(' / ')}`).toEqual(esperado);
    await cerrarSesion360(page);
}

test.describe.skip('INC104 Precio Segun Unidad - Test Happgi', () => {
    test('INC104 Precio Segun Unidad - Test Happgi', async ({ page }) => {
        await page.goto(testHappgiAdminConfig.pagina);
        // Happgi aún no tiene helper Playwright.
    });
});

test.describe('INC104 Precio Segun Unidad - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('INC104 Precio Segun Unidad - Test Hgi360', async ({ page }) => {
        await ejecutarPrueba360(page, testAdminConfig);
    });
});