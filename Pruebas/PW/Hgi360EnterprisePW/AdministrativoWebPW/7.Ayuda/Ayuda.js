import { test, expect } from '@playwright/test';
import { cerrarSesion360, ingresarAplicacion, esVisible } from '../../../../../Funciones/HelpersHgi360PW.js';
import { testAdminConfig, hgiAdminConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Ayuda del menú lateral (Administrativo 360). Revisado en vivo el 14-dic-2026 (8902, AutAdmin).
 * El panel de Ayuda (#BtnErpAyudaToggle) tiene: Chatea con Isa (#ErpAyudaChatIsa, abre #isa-chatbot-widget),
 * Soporte Remoto (#LinkManualUsuarioApp2 -> https://hgi.com.co/conexion-remota/, título h2) y Documentación
 * (#LinkManualUsuarioApp3 -> http://documentacionerpweb.hginet.co/, que muestra el centro de ayuda en un iframe).
 * Ya no hay "CANAL YOUTUBE" ni el menú viejo #MenuPrincipal, así que esa prueba se quitó.
 */
async function abrirEnlaceAyuda(page, id) {
    const enlace = page.locator(`#${id}`);
    if (!await esVisible(enlace, 3000)) {
        await page.locator('#BtnErpAyudaToggle').first().click();
        await page.waitForTimeout(1000);
    }
    await enlace.first().click();
}

/** Clic en un enlace target=_blank y devuelve la ventana nueva. */
async function abrirVentanaAyuda(page, id) {
    const [ventana] = await Promise.all([
        page.context().waitForEvent('page'),
        abrirEnlaceAyuda(page, id)
    ]);
    await ventana.waitForLoadState('domcontentloaded');
    return ventana;
}

async function pruebaChatIsa(page, config) {
    await ingresarAplicacion(page, config);
    await abrirEnlaceAyuda(page, 'ErpAyudaChatIsa');
    await expect(page.locator('#isa-chatbot-widget').first(), 'No se abrió el chat con Isa').toBeVisible({ timeout: 15000 });
    await cerrarSesion360(page);
}

async function pruebaSoporteRemoto(page, config) {
    await ingresarAplicacion(page, config);
    await expect(page.locator('#LinkManualUsuarioApp2').first()).toHaveAttribute('href', /hgi\.com\.co\/conexion-remota/);
    const ventana = await abrirVentanaAyuda(page, 'LinkManualUsuarioApp2');
    await expect(ventana.locator('h1, h2, h3').filter({ hasText: /Términos y condiciones para la conexión remota/i }).first(),
        'No se dirigió al apartado de Soporte Remoto de HGI').toBeVisible({ timeout: 20000 });
    await ventana.close();
    await cerrarSesion360(page);
}

async function pruebaDocumentacion(page, config) {
    await ingresarAplicacion(page, config);
    await expect(page.locator('#LinkManualUsuarioApp3').first()).toHaveAttribute('href', /documentacionerpweb\.hginet\.co/);
    const ventana = await abrirVentanaAyuda(page, 'LinkManualUsuarioApp3');
    await expect(ventana.locator('iframe[src*="centro-ayuda"]').first(), 'No se dirigió al Centro de ayuda HGI360')
        .toBeAttached({ timeout: 20000 });
    await ventana.close();
    await cerrarSesion360(page);
}

test.describe('Ayuda - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('Prueba Chatea con Isa - Test Hgi360', async ({ page }) => {
        await pruebaChatIsa(page, testAdminConfig);
    });

    test('Prueba Conexion Remota testerp - Test Hgi360', async ({ page }) => {
        await pruebaSoporteRemoto(page, testAdminConfig);
    });

    test('Prueba Documentacion - Test Hgi360', async ({ page }) => {
        await pruebaDocumentacion(page, testAdminConfig);
    });
});

test.describe('Ayuda - Hgi360 Admin', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(hgiAdminConfig.pagina);
    });

    test('Prueba Chatea con Isa - Hgi360 Admin', async ({ page }) => {
        await pruebaChatIsa(page, hgiAdminConfig);
    });

    test('Prueba Conexion Remota Hgi360 Admin - Hgi360 Admin', async ({ page }) => {
        await pruebaSoporteRemoto(page, hgiAdminConfig);
    });

    test('Prueba Documentacion - Hgi360 Admin', async ({ page }) => {
        await pruebaDocumentacion(page, hgiAdminConfig);
    });
});
