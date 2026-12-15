import { test, expect } from '@playwright/test';
import {
    abrirHerramientas360,
    cerrarSesion360,
    ingresarAplicacion,
    cerrarPestana360,
    eliminarRegistroDesdeGrid,
    escribir
} from '../../../../../../Funciones/HelpersHgi360PW.js';
import { testContable8901Config } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

const CODIGO_PERFIL = '0001';

async function ejecutarPrueba(page, config, ingresar) {
    await ingresar(page, config);
        await abrirHerramientas360(page, 'Perfiles');
        await escribir(page.locator('#gridPerfiles .dx-texteditor-input'), CODIGO_PERFIL, { reemplazar: false });
        await page.waitForTimeout(3000);
        await expect(page.locator('#gridPerfiles td').filter({ hasText: CODIGO_PERFIL }).first(), 'El perfil no existe').toBeAttached();
        await eliminarRegistroDesdeGrid(page, '#gridPerfiles');

        await cerrarPestana360(page);
        await cerrarSesion360(page);
}

test.describe('Prueba Herramientas Perfiles - Test Hgi360 Standard', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testContable8901Config.pagina);
    });

    test('Prueba Herramientas - Eliminar Registros - Test Hgi360 Standard', async ({ page }) => {
        await ejecutarPrueba(page, testContable8901Config, ingresarAplicacion);
    });
});
