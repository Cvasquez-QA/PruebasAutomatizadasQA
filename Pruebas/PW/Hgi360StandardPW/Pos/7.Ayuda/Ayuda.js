import { test, expect } from '@playwright/test';
import {
    cerrarSesion360,
    ingresarAplicacion,
    textoExacto
} from '../../../../../Funciones/HelpersHgi360PW.js';
import { testPosWeb8901Config } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Ayuda (test.hgi360.com, AutPos). En la versión React el menú lateral #ErpSidebarModulos tiene
// "Ayuda", "Soporte Remoto" y "Documentación"; cada enlace externo abre una ventana nueva.
// PENDIENTE: validar en el navegador el texto de la opción del canal de YouTube dentro de Ayuda.
const opcionLateral = (page, texto) => page.locator('#ErpSidebarModulos span').filter({ hasText: textoExacto(texto) }).filter({ visible: true });

/**
 * Ejecuta la acción que abre la ventana externa y valida que haya una ventana cuya URL cumpla el patrón.
 * En TestCafe se hacía con switchToWindow(w => patronUrl.test(w.url.href)) + closeWindow.
 */
async function abrirVentanaExterna(page, accion, patronUrl, mensaje) {
    const contexto = page.context();
    await accion();
    await page.waitForTimeout(5000);
    const buscar = () => contexto.pages().find(p => p !== page && patronUrl.test(p.url()));
    let ventana = buscar();
    if (!ventana) {
        ventana = await contexto.waitForEvent('page', { predicate: p => patronUrl.test(p.url()), timeout: 10000 }).catch(() => buscar());
    }
    expect(ventana, mensaje).toBeTruthy();
    await expect(ventana.locator('body').first(), mensaje).toBeAttached();
    await ventana.close();
}

async function pruebaYoutube(page, config) {
    await ingresarAplicacion(page, config);
    await opcionLateral(page, 'Ayuda').first().click();
    await page.waitForTimeout(1500);
    const canal = page.locator('#ErpMenuCardGrid .erp-menu-child-text').filter({ hasText: /youtube/i }).filter({ visible: true });
    await expect(canal.first(), 'No se encontró la opción del canal de YouTube en Ayuda').toBeAttached({ timeout: 8000 });
    await abrirVentanaExterna(page, () => canal.first().click(), /youtube\.com/i, 'No se dirigió al canal de YouTube de Hgi360');
    await cerrarSesion360(page);
}

async function pruebaSoporteRemoto(page, config) {
    await ingresarAplicacion(page, config);
    await abrirVentanaExterna(page, () => opcionLateral(page, 'Soporte Remoto').first().click(), /soporte|remot|hgi/i,
        'No se dirigió al apartado de Soporte Remoto de Hgi360');
    await cerrarSesion360(page);
}

async function pruebaDocumentacion(page, config) {
    await ingresarAplicacion(page, config);
    await abrirVentanaExterna(page, () => opcionLateral(page, 'Documentación').first().click(), /ayuda|doc|hgi/i,
        'No se dirigió al Centro de ayuda Hgi360');
    await cerrarSesion360(page);
}

test.describe('Prueba Ayuda testerp Pos - Test Hgi360 Standard', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPosWeb8901Config.pagina);
    });

    test('Prueba Redireccionamiento canal de Youtube testerp - Test Hgi360 Standard', async ({ page }) => {
        await pruebaYoutube(page, testPosWeb8901Config);
    });

    test('Prueba Conexion Remota testerp - Test Hgi360 Standard', async ({ page }) => {
        await pruebaSoporteRemoto(page, testPosWeb8901Config);
    });

    test('Prueba Documentacion - Test Hgi360 Standard', async ({ page }) => {
        await pruebaDocumentacion(page, testPosWeb8901Config);
    });
});
