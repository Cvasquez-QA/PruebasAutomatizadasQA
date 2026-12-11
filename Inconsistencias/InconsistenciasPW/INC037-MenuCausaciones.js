import { test, expect } from '@playwright/test';
import {
    abrirHerramientas360,
    abrirMovimientos360,
    cerrarPestana360,
    cerrarSesion360,
    elegirEnLookup360,
    ingresarAplicacion,
    textoExacto,
    escribir,
    existe
} from '../../Funciones/HelpersHgi360PW.js';
import { testAdminConfig, testHappgiAdminConfig, testPosWebConfig, testHappgiPosConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';

async function permisoCausacionesExiste360(page) {
    await abrirHerramientas360(page, 'Permisos x perfil');
    await elegirEnLookup360(page, '#PermisosPerfil_Perfil', '01');
    const arbol = page.locator('.dx-treelist').filter({ visible: true });
    await expect(arbol, 'No cargó el árbol de permisos del perfil').toBeAttached({ timeout: 20000 });
    const buscar = arbol.locator('.dx-treelist-search-panel .dx-texteditor-input, .dx-datagrid-search-panel .dx-texteditor-input');
    if (await existe(buscar, 2000)) {
        await escribir(buscar, 'Causaciones');
        await page.waitForTimeout(2500);
    } else {
        for (let i = 0; i < 15; i++) {
            const cerrado = arbol.locator('.dx-treelist-collapsed').filter({ visible: true });
            if (!await existe(cerrado, 500)) {
                break;
            }
            await cerrado.nth(0).click();
            await page.waitForTimeout(400);
        }
    }
    const existePermiso = await arbol.locator('td').filter({ visible: true }).filter({ hasText: textoExacto('Causaciones') }).count() > 0;
    await cerrarPestana360(page);
    return existePermiso;
}

async function ejecutarPruebaAdmin360(page, config) {
    await ingresarAplicacion(page, config);
    await page.locator('#ErpSidebarModulos span').filter({ hasText: 'Movimientos' }).click();
    await expect(
        page.locator('#ErpMenuCardGrid .erp-menu-child-text').filter({ hasText: /^\s*Causaciones\s*$/i }),
        'No está el menú de Causaciones'
    ).toBeAttached({ timeout: 15000 });
    await abrirMovimientos360(page, 'Causaciones');
    await expect(
        page.locator('[data-testid="ListagridDocumentosCausaciones"], #ListagridDocumentosCausaciones'),
        'No se muestra la grid de Causaciones'
    ).toBeAttached({ timeout: 20000 });
    await cerrarPestana360(page);
    expect(await permisoCausacionesExiste360(page), 'No está el permiso de Causaciones').toBeTruthy();
    await cerrarSesion360(page);
}

async function ejecutarPruebaPos360(page, config) {
    await ingresarAplicacion(page, config);
    await page.locator('#ErpSidebarModulos span').filter({ hasText: 'Movimientos' }).click();
    await expect(page.locator('#ErpMenuCardGrid .erp-menu-child-text'), 'No cargó el menú de Movimientos').toBeAttached({ timeout: 15000 });
    await expect(
        page.locator('#ErpMenuCardGrid .erp-menu-child-text').filter({ hasText: /^\s*Causaciones\s*$/i }),
        'Está el menú de Causaciones en POS'
    ).toHaveCount(0);
    expect(await permisoCausacionesExiste360(page), 'Está el permiso de Causaciones en POS').toBeFalsy();
    await cerrarSesion360(page);
}

test.describe('Prueba INC037 Admin - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('Prueba INC037 menu causaciones movimientos - permisos Admin - Test Hgi360', async ({ page }) => {
        await ejecutarPruebaAdmin360(page, testAdminConfig);
    });
});

test.describe.skip('Prueba INC037 testHappgi Admin', () => {
    test('Prueba INC037 menu causaciones movimientos - permisos testhappgi admin', async ({ page }) => {
        await page.goto(testHappgiAdminConfig.pagina);
        // Pendiente: migrar con HelpersHappgiPW cuando exista.
    });
});

test.describe('Prueba INC037 POS - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPosWebConfig.pagina);
    });

    test('Prueba INC037 menu causaciones movimientos - permisos POS - Test Hgi360', async ({ page }) => {
        await ejecutarPruebaPos360(page, testPosWebConfig);
    });
});

test.describe.skip('Prueba INC037 testHappgi Pos', () => {
    test('Prueba INC037 menu causaciones movimientos - permisos testhappgi', async ({ page }) => {
        await page.goto(testHappgiPosConfig.pagina);
        // Pendiente: migrar con HelpersHappgiPW cuando exista.
    });
});