import { test, expect } from '@playwright/test';
import { abrirCambioPeriodo360, cerrarSesion360, escribir, ingresarAplicacion } from '../../Funciones/HelpersHgi360PW.js';
import {
    testAdminConfig,
    testNominaConfig,
    testHappgiAdminConfig,
    testHappgiNominaConfig
} from '../../ParametrosPruebas/ParametrosPruebas.js';

/** En Cambiar Periodo, al filtrar los años por "202" no deben quedar años 201x. */
async function ejecutarPrueba360(page, config) {
    const opciones = page.locator('.dx-overlay-content').filter({ visible: true }).locator('.dx-list-item');
    const buscador = page.locator('.dx-overlay-content').filter({ visible: true }).locator('input.dx-texteditor-input');
    await ingresarAplicacion(page, config);
    await abrirCambioPeriodo360(page);
    await page.locator('#TxtCambioPeriodo_Anyo .dx-lookup-field').click();
    await expect(opciones.first(), 'La lista de años está vacía').toBeAttached({ timeout: 10000 });
    await expect(buscador.first(), 'La lista de años no tiene buscador').toBeAttached();
    await escribir(buscador.first(), '202');
    await page.waitForTimeout(2000);
    const total = await opciones.count();
    const textos = [];
    for (let i = 0; i < total; i++) {
        textos.push((await opciones.nth(i).innerText()).trim());
    }
    await page.keyboard.press('Escape');
    expect(textos.length, 'El filtro "202" no dejó ningún año').toBeGreaterThan(0);
    const fuera = textos.filter(texto => !texto.includes('202'));
    expect(fuera.join(', '), `No se filtra bien, aparecen años que no entran en el filtro: ${textos.join(', ')}`).toBe('');
    await page.keyboard.press('Escape');
    await cerrarSesion360(page);
}

test.describe('INC080 Filtro Cambio Periodo Admin - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('INC080 Filtro Cambio Periodo Admin - Test Hgi360', async ({ page }) => {
        await ejecutarPrueba360(page, testAdminConfig);
    });
});

test.describe('INC080 Filtro Cambio Periodo Nomina - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testNominaConfig.pagina);
    });

    test('INC080 Filtro Cambio Periodo Nomina - Test Hgi360', async ({ page }) => {
        await ejecutarPrueba360(page, testNominaConfig);
    });
});

test.describe.skip('INC080 Filtro Cambio Periodo Happgi Admin', () => {
    test('INC080 Filtro Cambio Periodo Happgi Admin', async ({ page }) => {
        await page.goto(testHappgiAdminConfig.pagina);
        // Pendiente: migrar con HelpersHappgiPW cuando exista.
    });
});

test.describe.skip('INC080 Filtro Cambio Periodo Happgi Nomina', () => {
    test('INC080 Filtro Cambio Periodo Happgi Nomina', async ({ page }) => {
        await page.goto(testHappgiNominaConfig.pagina);
        // Pendiente: migrar con HelpersHappgiPW cuando exista.
    });
});