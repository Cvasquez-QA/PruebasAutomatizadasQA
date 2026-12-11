import { test, expect } from '@playwright/test';
import { abrirMovimientos360, cerrarSesion360, ingresarAplicacion, escribir, existe } from '../../Funciones/HelpersHgi360PW.js';
import { hgiPosConfig, testPosWebConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';

async function ejecutarPrueba360(page, config) {
    const usuario = page.locator('#ConsultaProductos_Supervisor_User .dx-texteditor-input');
    const clave = page.locator('#ConsultaProductos_Supervisor_Pass .dx-texteditor-input');
    const aviso = page.locator('.swal2-popup, .dx-overlay-content, .modal-content').filter({ visible: true });
    const confirmar = page.locator('button.swal2-confirm').filter({ visible: true });

    await ingresarAplicacion(page, { ...config, usuario: 'consulta' });
    const moduloActual = page.locator('#LblAplicacionActual');
    await expect(moduloActual, 'No se ve el selector de módulo').toBeVisible({ timeout: 20000 });
    for (let intento = 0; intento < 3 && (await moduloActual.innerText()).trim() !== 'POS'; intento++) {
        const opcionPos = page.locator('#dropdownAplicacionesMenu .erp-panel-item').filter({ visible: true }).filter({ hasText: /^\s*POS\b/ });
        await page.locator('.erp-selector-trigger').filter({ hasText: /M[oó]dulo actual/ }).click();
        if (!await existe(opcionPos, 5000)) {
            continue;
        }
        await opcionPos.nth(0).click();
        await page.waitForTimeout(4000);
        if (await existe(confirmar, 3000)) {
            await confirmar.click();
            await page.waitForTimeout(4000);
        }
        await expect(moduloActual, 'No recargó el encabezado al cambiar de módulo').toBeVisible({ timeout: 20000 });
    }
    await expect(moduloActual, 'No se pudo cambiar al módulo POS').toContainText('POS');
    await abrirMovimientos360(page, 'Consulta productos');
    await page.locator('#BtnSalirAdmin_ConsultaProductos').filter({ visible: true }).click();
    await expect(usuario, 'No salió el modal de supervisor').toBeVisible({ timeout: 10000 });
    await escribir(usuario, 'CONSULTA');
    await page.keyboard.press('Enter');
    await escribir(clave, '123');
    await page.keyboard.press('Enter');
    await expect(
        aviso.filter({ hasText: 'Usuario actual sin permisos, favor ingresar un usuario con permisos' }),
        'No salió "Usuario actual sin permisos, favor ingresar un usuario con permisos"'
    ).toBeAttached({ timeout: 10000 });
    if (await existe(confirmar, 2000)) {
        await confirmar.click();
    }
    await expect(usuario, 'No está el foco en usuario').toBeFocused();
    await escribir(usuario, 'CVASQUEZ');
    await page.keyboard.press('Enter');
    await escribir(clave, '14');
    await page.keyboard.press('Enter');
    await expect(
        aviso.filter({ hasText: 'Usuario o clave incorrectos.' }),
        'No salió "Usuario o clave incorrectos."'
    ).toBeAttached({ timeout: 10000 });
    if (await existe(confirmar, 2000)) {
        await confirmar.click();
    }
    await expect(clave, 'No se hizo el foco en la contraseña').toBeFocused();
    await page.keyboard.press('Escape');
    await page.goto(config.pagina);
    if (await existe(page.locator('#divpanelmaster .erp-user-trigger'), 20000)) {
        await cerrarSesion360(page);
    }
}

test.describe('Prueba INC038 POS - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPosWebConfig.pagina);
    });

    test('Prueba INC038 Prueba Credenciales Supervisor POS - Test Hgi360', async ({ page }) => {
        await ejecutarPrueba360(page, testPosWebConfig);
    });
});

// [02-nov-2026] Comentado: solo se corren las pruebas en ambientes de test (test.hgi360.com / test.happgi.com).
// test.describe('Prueba INC038 Hgi360 POS', () => {
//     test.beforeEach(async ({ page }) => {
//         await page.goto(hgiPosConfig.pagina);
//     });
//     test('Prueba INC038 Prueba Credenciales Supervisor Hgi360', async ({ page }) => {
//         await ejecutarPrueba360(page, hgiPosConfig);
//     });
// });