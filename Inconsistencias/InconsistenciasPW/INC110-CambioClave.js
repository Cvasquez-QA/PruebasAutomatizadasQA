import { test, expect } from '@playwright/test';
import { cerrarSesion360, ingresarAplicacion, escribir, existe } from '../../Funciones/HelpersHgi360PW.js';
import { testAdminConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * INC110 - Cambiar clave: valida requeridos y mínimo de 12 caracteres, cambia a una clave temporal y la revierte a la
 * original (la clave original debe cumplir la misma política para poder revertirla).
 */

const CLAVE_TEMPORAL = 'Calidad2027*';
const MENSAJES_REQUERIDOS = [/La clave anterior es requerida/, /La clave nueva es requerida/, /Debes? confirmar la clave/];
const MSG_MIN_CARACTERES = /La clave nueva debe tener al menos 12 caracteres/;
const MSG_EXITO = /La contrase[ñn]a fue actualizada correctamente/;

const campo = (page, id) => page.locator(`#${id} .dx-texteditor-input`);
const mensaje = (page, texto) => page.locator('.erp-form-error__text, .dx-invalid-message, .erp-toast, #validar_modalCambiarClaveUsuario div')
    .filter({ visible: true }).filter({ hasText: texto });

async function abrirCambiarClave(page) {
    await page.locator('.erp-user-trigger').filter({ visible: true }).first().click({ timeout: 15000 });
    await page.locator('#lstCambiarClave').filter({ visible: true }).click({ timeout: 10000 });
    await expect(campo(page, 'claveAnterior'), 'No se abrió el modal de cambiar clave').toBeVisible({ timeout: 10000 });
}

async function cambiarClave(page, anterior, nueva) {
    await escribir(campo(page, 'claveAnterior'), anterior);
    await escribir(campo(page, 'nuevaClave'), nueva);
    await escribir(campo(page, 'confirmar'), nueva);
    await page.locator('#CambiarClaveUsuario_BtnGuardar_btn, #CambiarClaveUsuario_BtnGuardar').filter({ visible: true }).first().click();
    return existe(mensaje(page, MSG_EXITO).first(), 15000);
}

async function ejecutarPrueba(page, config) {
    const modal = page.locator('#validar_modalCambiarClaveUsuario, .dx-overlay-content').filter({ visible: true });
    const btnGuardar = page.locator('#CambiarClaveUsuario_BtnGuardar_btn, #CambiarClaveUsuario_BtnGuardar').filter({ visible: true });

    expect(config.clave.length >= 12, 'La clave original no cumple la política de 12 caracteres: no se podría revertir').toBeTruthy();
    await ingresarAplicacion(page, config);
    await abrirCambiarClave(page);

    const valores = [['claveAnterior', config.clave], ['nuevaClave', CLAVE_TEMPORAL]];
    for (let i = 0; i < MENSAJES_REQUERIDOS.length; i++) {
        await btnGuardar.first().click();
        await expect(mensaje(page, MENSAJES_REQUERIDOS[i]).first(),
            `No se mostró: "${MENSAJES_REQUERIDOS[i].source}"`).toBeAttached({ timeout: 5000 });
        if (valores[i]) {
            await escribir(campo(page, valores[i][0]), valores[i][1]);
        }
    }

    await escribir(campo(page, 'claveAnterior'), config.clave);
    await escribir(campo(page, 'nuevaClave'), '123');
    await escribir(campo(page, 'confirmar'), '123');
    await btnGuardar.first().click();
    await expect(mensaje(page, MSG_MIN_CARACTERES).first(),
        'No se mostró la validación de mínimo de caracteres').toBeAttached({ timeout: 5000 });

    const cambiada = await cambiarClave(page, config.clave, CLAVE_TEMPORAL);
    let revertida = false;
    for (let intento = 0; intento < 2 && !revertida; intento++) {
        await page.waitForTimeout(2000);
        if (!await existe(campo(page, 'claveAnterior').filter({ visible: true }))) {
            await abrirCambiarClave(page);
        }
        revertida = await cambiarClave(page, CLAVE_TEMPORAL, config.clave);
    }
    expect(cambiada, 'No se mostró el mensaje de clave actualizada').toBeTruthy();
    expect(revertida, 'ATENCIÓN: no se pudo revertir la clave del usuario a la original').toBeTruthy();
    if (await existe(modal.locator('.dx-closebutton').first())) {
        await modal.locator('.dx-closebutton').first().click();
    }
    await cerrarSesion360(page);
}

test.describe('INC110 Cambio clave - Test Hgi360 Admin', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('INC110 Cambio clave - Test Hgi360 Admin', async ({ page }) => {
        await ejecutarPrueba(page, testAdminConfig);
    });
});

// [02-nov-2026] Comentado: solo se corren las pruebas en ambientes de test (test.hgi360.com / test.happgi.com).
// fixture `INC110 Cambio clave - Hgi360 Admin`
//     .page(hgiAdminConfig.pagina)
//     .afterEach(async t => {
//         await limpiarCacheChromeTestCafe(t);
//     });

// test('INC110 Cambio clave - Hgi360 Admin', async t => {
//     await ejecutarPrueba(t, hgiAdminConfig);
// });