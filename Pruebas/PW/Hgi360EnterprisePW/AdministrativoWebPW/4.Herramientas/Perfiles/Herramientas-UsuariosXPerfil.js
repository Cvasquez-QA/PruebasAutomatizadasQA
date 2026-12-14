import { test, expect } from '@playwright/test';
import { cerrarPestana360, cerrarSesion360, ingresarAplicacion, existe, popupEdicion360 } from '../../../../../../Funciones/HelpersHgi360PW.js';
import { abrirOpcionContable360 } from '../../../../../../Funciones/HelpersMaestrosContable360PW.js';
import {
    PERFIL_QA,
    asegurarPerfilQA360,
    eliminarFilaSeguridad360,
    elegirLookupBuscando360,
    guardarPopupSeguridad360,
    marcarCasillaPopup360
} from '../../../../../../Funciones/HelpersSeguridad360PW.js';
import { testAdminConfig, hgiAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Herramientas > Usuarios x Perfil (Administrativo 360). Probado en vivo el 14-dic-2026 (8902, AutAdmin).
 * En el perfil 0002 - PerfilQAPermisos (lo crea si no existe): agrega el usuario H11 en el popup ("Perfiles Usuario
 * almacenado correctamente."), lo desactiva ("... actualizado correctamente.") y lo quita ("... eliminado correctamente.").
 * El usuario H11 se llama "H11 - PRUEBA 11" (antes la prueba buscaba "H11 - H11").
 */
const USUARIO = 'H11';
const USUARIO_TEXTO = 'H11 - PRUEBA 11';
const GRID = '[data-testid="gridUsuariosPerfil"], #gridUsuariosPerfil';

const filaUsuario = page => page.locator(GRID).locator('tr.dx-data-row').filter({ hasText: USUARIO_TEXTO, visible: true });

async function ejecutarPrueba(page, config) {
    await ingresarAplicacion(page, config);
    await asegurarPerfilQA360(page);

    await abrirOpcionContable360(page, 'Herramientas', 'Usuarios x Perfil');
    await elegirLookupBuscando360(page, '#txtUsuariosPerfil_Perfil', PERFIL_QA.codigo, PERFIL_QA.texto);
    if (await existe(filaUsuario(page), 3000)) {
        await eliminarFilaSeguridad360(page, filaUsuario(page), /Usuario eliminado correctamente/i);
    }

    // Agregar
    await page.locator(GRID).locator('.dx-icon-edit-button-addrow').first().click();
    await expect(popupEdicion360(page).first(), 'No se abrió el popup del usuario').toBeVisible({ timeout: 10000 });
    await elegirLookupBuscando360(page, popupEdicion360(page).locator('[id$="_Usuario"]'), USUARIO, USUARIO_TEXTO);
    await marcarCasillaPopup360(page, 'Activado', true);
    await guardarPopupSeguridad360(page, /Usuario almacenado correctamente/i);
    await expect(filaUsuario(page).first(), `No quedó ${USUARIO} en el perfil`).toBeVisible({ timeout: 10000 });

    // Editar: desactivar
    await filaUsuario(page).locator('[aria-label="Editar"]').first().click();
    await expect(popupEdicion360(page).first(), 'No se abrió la edición del usuario').toBeVisible({ timeout: 10000 });
    await marcarCasillaPopup360(page, 'Activado', false);
    await guardarPopupSeguridad360(page, /Usuario actualizado correctamente/i);
    await expect(filaUsuario(page).locator('[aria-checked]').first(), `${USUARIO} sigue activado`)
        .toHaveAttribute('aria-checked', 'false', { timeout: 10000 });

    // Eliminar
    await eliminarFilaSeguridad360(page, filaUsuario(page), /Usuario eliminado correctamente/i);
    await expect(filaUsuario(page), `${USUARIO} sigue en el perfil`).toHaveCount(0, { timeout: 10000 });

    await cerrarPestana360(page);
    await cerrarSesion360(page);
}

test.describe('Prueba Usuarios x Perfil - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('Prueba Usuarios x Perfil - Test Hgi360', async ({ page }) => {
        await ejecutarPrueba(page, testAdminConfig);
    });
});

test.describe('Prueba Usuarios x Perfil - Hgi360 Admin', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(hgiAdminConfig.pagina);
    });

    test('Prueba Usuarios x Perfil - Hgi360 Admin', async ({ page }) => {
        await ejecutarPrueba(page, hgiAdminConfig);
    });
});
