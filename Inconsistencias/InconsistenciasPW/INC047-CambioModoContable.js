import { test, expect } from '@playwright/test';
import {
    abrirHerramientas360,
    cerrarPestana360,
    cerrarSesion360,
    ingresarAplicacion
} from '../../Funciones/HelpersHgi360PW.js';
import {
    testAdminConfig,
    testHappgiAdminConfig,
    testHappgiPosConfig,
    testPosWebConfig
} from '../../ParametrosPruebas/ParametrosPruebas.js';

const radiosModo360 = page => page.locator('#TxtPrm_General_IntModoGral .dx-radiobutton');
const mensajeGuardado360 = page => page.locator('.swal2-popup, .erp-toast').filter({ visible: true })
    .filter({ hasText: /Registro almacenado correctamente|actualizad[oa] con [ée]xito|guardad[oa] con [ée]xito/i });

/** Abre Parámetros en edición y deja visible la pestaña que tiene el Modo contable. */
async function editarParametrosModo360(page) {
    await abrirHerramientas360(page, 'Parámetros');
    await expect(page.locator('[id^="tabs_parametros_"]').first()).toBeAttached({ timeout: 20000 });
    await page.locator('#BtnEditar_btn, #BtnEditar').filter({ visible: true }).nth(0).click();
    await page.waitForTimeout(2000);
    const radios = radiosModo360(page).filter({ visible: true });
    if (!(await radios.count())) {
        const pestanas = page.locator('[id^="tabs_parametros_"]').filter({ visible: true });
        const total = await pestanas.count();
        for (let i = 0; i < total && !(await radios.count()); i++) {
            await pestanas.nth(i).click();
            await page.waitForTimeout(1000);
        }
    }
    await expect(radios.first(), 'No se encontró el parámetro Modo contable (#TxtPrm_General_IntModoGral)').toBeAttached();
}

async function indiceModoActual360(page) {
    const radios = radiosModo360(page);
    const total = await radios.count();
    for (let i = 0; i < total; i++) {
        if (await radios.nth(i).evaluate(el => el.classList.contains('dx-radiobutton-checked'))) {
            return i;
        }
    }
    return -1;
}

async function guardarModo360(page, indice) {
    const radios = radiosModo360(page);
    await radios.nth(indice).click();
    await page.waitForTimeout(1500);
    await page.locator('#BtnGuardar_btn, #BtnGuardar').filter({ visible: true }).nth(0).click();
    await expect(mensajeGuardado360(page).first(), 'No se está generando el mensaje de guardado correcto')
        .toBeAttached({ timeout: 15000 });
    const confirmar = page.locator('button.swal2-confirm').filter({ visible: true });
    if (await confirmar.count()) {
        await confirmar.click();
    }
    await page.waitForTimeout(2000);
}

/** Cambia el modo contable, valida el mensaje de guardado y lo deja como estaba. */
async function ejecutarPrueba360(page, config) {
    await ingresarAplicacion(page, config);
    await editarParametrosModo360(page);
    const original = await indiceModoActual360(page);
    expect(original).toBeGreaterThanOrEqual(0);
    const total = await radiosModo360(page).count();
    const nuevo = (original + 1) % total;
    let cambiado = false;
    try {
        await guardarModo360(page, nuevo);
        cambiado = true;
    } finally {
        if (cambiado) {
            await cerrarPestana360(page);
            await editarParametrosModo360(page);
            await guardarModo360(page, original);
        }
    }
    await cerrarSesion360(page);
}

test.describe('Prueba INC047 Admin - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('Prueba INC047 prueba Cambio de Modo Contable Admin - Test Hgi360', async ({ page }) => {
        await ejecutarPrueba360(page, testAdminConfig);
    });
});

// [02-nov-2026] Comentado: solo se corren las pruebas en ambientes de test (test.hgi360.com / test.happgi.com).
// test.describe('Prueba INC047 Hgi360 Admin', () => {
//     test.beforeEach(async ({ page }) => {
//         await page.goto(hgiAdminConfig.pagina);
//     });
//     test('Prueba INC047 prueba Cambio de Modo Contable Hgi360', async ({ page }) => {
//         await ejecutarPrueba360(page, hgiAdminConfig);
//     });
// });

test.describe.skip('Prueba INC047 testhappgi Admin', () => {
    test('Prueba INC047 prueba Cambio de Modo Contable testhappi admin', async ({ page }) => {
        await page.goto(testHappgiAdminConfig.pagina);
        // Pendiente: migrar ejecutarPrueba Happgi con HelpersHappgiPW cuando exista.
    });
});

test.describe('Prueba INC047 Pos - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPosWebConfig.pagina);
    });

    test('Prueba INC047 prueba Cambio de Modo Contable Pos - Test Hgi360', async ({ page }) => {
        await ejecutarPrueba360(page, testPosWebConfig);
    });
});

// [02-nov-2026] Comentado: solo se corren las pruebas en ambientes de test (test.hgi360.com / test.happgi.com).
// test.describe('Prueba INC047 Hgi360 Pos', () => {
//     test.beforeEach(async ({ page }) => {
//         await page.goto(hgiPosConfig.pagina);
//     });
//     test('Prueba INC047 prueba Cambio de Modo Contable Hgi360 Pos', async ({ page }) => {
//         await ejecutarPrueba360(page, hgiPosConfig);
//     });
// });

test.describe.skip('Prueba INC047 testhappgi Pos', () => {
    test('Prueba INC047 prueba Cambio de Modo Contable testhappi Pos', async ({ page }) => {
        await page.goto(testHappgiPosConfig.pagina);
        // Pendiente: migrar ejecutarPrueba Happgi con HelpersHappgiPW cuando exista.
    });
});