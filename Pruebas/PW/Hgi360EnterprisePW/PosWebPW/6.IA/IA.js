import { test, expect } from '@playwright/test';
import {
    cerrarSesion360,
    ingresarAplicacion,
    escribir,
    abrirOpcionLateral360
} from '../../../../../Funciones/HelpersHgi360PW.js';

import { testPosWebConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

// IA (test.hgi360.com, AutPos). El módulo POS en React no tiene el menú "IA > Inteligencia Artificial";
// el asistente se abre desde "Chatea con Isa" en el menú lateral.
// PENDIENTE: validar en el navegador los selectores del chat (campo de texto y respuestas).
const CONSULTA_IA = 'hola';

async function ejecutarPrueba(page, config) {
    await ingresarAplicacion(page, config);
    await abrirOpcionLateral360(page, 'Chatea con Isa');
    await page.waitForTimeout(3000);

    const campo = page.locator('textarea, input[type="text"]').filter({ visible: true }).and(page.locator('[placeholder]:not([placeholder=""])')).last();
    const mensajes = page.locator('[class*="message"], [class*="mensaje"], [class*="chat"] p').filter({ visible: true });
    const antes = await mensajes.count();

    await expect(campo, 'No se abrió el chat de Isa').toBeAttached({ timeout: 15000 });
    await escribir(campo, CONSULTA_IA, { reemplazar: false });
    await page.keyboard.press('Enter');
    await page.waitForTimeout(10000);
    await expect.poll(() => mensajes.count(), { message: 'Isa no respondió la consulta', timeout: 30000 }).toBeGreaterThan(antes + 1);

    await cerrarSesion360(page);
}

test.describe('Prueba IA testhappgi Pos - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPosWebConfig.pagina);
    });

    test('Prueba Respuesta IA testhappgi - Test Hgi360', async ({ page }) => {
        await ejecutarPrueba(page, testPosWebConfig);
    });
});
