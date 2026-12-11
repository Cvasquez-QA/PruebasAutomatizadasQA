import { test, expect } from '@playwright/test';
import {
    abrirHerramientas360,
    abrirMaestros360,
    cerrarPestana360,
    cerrarSesion360,
    elegirEnLookup360,
    ingresarAplicacion,
    existe
} from '../../Funciones/HelpersHgi360PW.js';
import { testPosWebConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * INC039 - Permisos x usuario > Extras > Tipos de terceros (usuario AutPos).
 * Con el permiso extra del tipo 0 - GENERAL el maestro Terceros muestra menos registros que sin él.
 */

const USUARIO = 'AutPos';
const gridExtras = page => page.locator('[data-testid="grid_opc_extras_usuario_tipos_terceros"], #grid_opc_extras_usuario_tipos_terceros').filter({ visible: true });
const confirmar = page => page.locator('button.swal2-confirm').filter({ visible: true });

const abrirExtrasTiposTerceros = async (page) => {
    await abrirHerramientas360(page, 'Permisos x usuario');
    await elegirEnLookup360(page, '#UsuariosPermisos_Usuario', USUARIO, 'autpos');
    await page.locator('#tabs_UsuariosPermisos_extras').click();
    await page.locator('#tabs_UsuariosPermisosExtras_tipos_terceros').click();
    await expect(gridExtras(page), 'No cargó la grid de tipos de terceros extras').toBeAttached({ timeout: 15000 });
};

const contarTerceros = async (page) => {
    await abrirMaestros360(page, 'Terceros', 'terceros');
    const grid = page.locator('[data-testid="gridTerceros"]').filter({ visible: true });
    await expect(grid.locator('tr.dx-data-row, .dx-datagrid-nodata').filter({ visible: true }), 'No cargó el maestro Terceros').toBeAttached({ timeout: 30000 });
    const info = grid.locator('.dx-info');
    const texto = await existe(info, 2000) ? await info.innerText() : '';
    await cerrarPestana360(page);
    const numeros = texto.replace(/\./g, '').match(/\d+/g) || [];
    return numeros.length ? Number(numeros[numeros.length - 1]) : 0;
};

test.describe('Prueba INC039 POS - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPosWebConfig.pagina);
    });

    test('Prueba INC039 Prueba Permisos Extras POS - Test Hgi360', async ({ page }) => {
        await ingresarAplicacion(page, testPosWebConfig);
        await abrirExtrasTiposTerceros(page);

        let agregado = false;
        try {
            await page.locator('.dx-icon-add, .dx-icon-plus, [aria-label="Agregar"]').filter({ visible: true }).nth(-1).click();
            const popup = page.locator('.dx-overlay-content').filter({ visible: true }).filter({ hasText: 'Tipos de terceros' });
            await popup.filter({ hasText: 'Tipos de terceros' }).waitFor({ state: 'attached', timeout: 10000 });
            await popup.locator('.dx-lookup-field').nth(0).click();
            await page.locator('.dx-overlay-content').filter({ visible: true }).locator('.dx-list-item').filter({ hasText: '0 - GENERAL' }).nth(0).click();
            await popup.locator('.dx-button').filter({ hasText: 'Guardar' }).nth(0).click();
            await page.waitForTimeout(2000);
            if (await existe(confirmar(page), 3000)) {
                await confirmar(page).click();
            }
            await expect(gridExtras(page).locator('tr.dx-data-row').filter({ hasText: 'GENERAL' }), 'No quedó agregado el tipo de tercero 0 - GENERAL en los permisos extras').toBeAttached({ timeout: 10000 });
            agregado = true;
            await cerrarPestana360(page);

            const conPermiso = await contarTerceros(page);

            await abrirExtrasTiposTerceros(page);
            await gridExtras(page).locator('tr.dx-data-row').filter({ hasText: 'GENERAL' }).locator('[aria-label="Eliminar"], .dx-link-delete').nth(0).click();
            await confirmar(page).click({ timeout: 10000 });
            await page.waitForTimeout(2000);
            agregado = false;
            await cerrarPestana360(page);

            const sinPermiso = await contarTerceros(page);
            expect(conPermiso, `El número de registros sin el permiso extra (${sinPermiso}) no aumentó frente al de con permiso (${conPermiso})`).toBeLessThan(sinPermiso);
        } finally {
            if (agregado) {
                await abrirExtrasTiposTerceros(page);
                const fila = gridExtras(page).locator('tr.dx-data-row').filter({ hasText: 'GENERAL' });
                if (await existe(fila, 2000)) {
                    await fila.locator('[aria-label="Eliminar"], .dx-link-delete').nth(0).click();
                    await confirmar(page).click({ timeout: 10000 });
                }
            }
        }
        await cerrarSesion360(page);
    });
});