import { test, expect } from '@playwright/test';
import { cerrarSesion360, escribir, ingresarAplicacion } from '../../Funciones/HelpersHgi360PW.js';
import {
    eliminarDocumentoActual360,
    esperarLineasDocumento,
    escribirProductoDocumento,
    guardarDocumento360,
    nuevoDocumento360
} from '../../Funciones/HelpersDocumentos360PW.js';
import { testPosWebConfig, testHappgiPosConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';

const campo = (page, nombre) => page.locator(`#txtDocumento_Detalle_${nombre}_cursor_1`);

async function vaciarCampo(page, nombre) {
    const loc = campo(page, nombre);
    await expect(loc, `La transacción 997 no tiene el campo ${nombre} en el detalle`).toBeAttached();
    await loc.click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');
}

async function escribirCampo(page, nombre, valor) {
    const loc = campo(page, nombre);
    await loc.click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');
    await escribir(loc, valor);
}

/** TX 997: si se borran Fecha1 y Fecha2 de la línea, al editarla deben seguir vacías (no se rellenan solas). */
async function ejecutarPrueba360(page, config) {
    await ingresarAplicacion(page, config);
    await nuevoDocumento360(page, '997', /^\s*997 -/);
    await guardarDocumento360(page);
    try {
        await escribirProductoDocumento(page, '01');
        await escribirCampo(page, 'Cantidad', '1');
        await escribirCampo(page, 'ValorUnitario', '1000');
        await vaciarCampo(page, 'Fecha1');
        await vaciarCampo(page, 'Fecha2');
        await page.locator('#txtDocumento_Detalle_Boton_1 .dx-icon-save').click();
        await page.waitForTimeout(1500);
        await esperarLineasDocumento(page, 1, 'No se grabó la línea del producto 01');
        await page.locator('[data-testid="gridDocumentosConsulta"] tr.dx-data-row').nth(0).locator('[aria-label="Editar"]').click();
        await expect(campo(page, 'Producto'), 'La línea no cargó para editarla').toHaveValue('01', { timeout: 10000 });
        await page.waitForTimeout(1000);
        await expect(campo(page, 'Fecha1'), 'El campo Fecha1 no quedó vacío').toHaveValue('');
        await expect(campo(page, 'Fecha2'), 'El campo Fecha2 no quedó vacío').toHaveValue('');
    } finally {
        await eliminarDocumentoActual360(page);
    }
    await cerrarSesion360(page);
}

test.describe('Prueba INC072 Campo Fecha Detalle Documento POS - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPosWebConfig.pagina);
    });

    test('Prueba INC072 Campo Fecha Detalle Documento POS - Test Hgi360', async ({ page }) => {
        await ejecutarPrueba360(page, testPosWebConfig);
    });
});

test.describe.skip('Prueba INC072 Campo Fecha Detalle Documento Happgi POS', () => {
    test('Prueba INC072 Campo Fecha Detalle Documento Happgi POS', async ({ page }) => {
        await page.goto(testHappgiPosConfig.pagina);
        // Pendiente: migrar con HelpersHappgiPW cuando exista.
    });
});