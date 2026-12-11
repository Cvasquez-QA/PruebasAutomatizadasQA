import { test, expect } from '@playwright/test';
import {
    abrirHerramientas360,
    buscarEnGrid360,
    cerrarSesion360,
    elegirEnLookup360,
    eliminarFilaSiExiste360,
    filaGrid360,
    ingresarAplicacion,
    nuevoRegistroGrid360,
    textoExacto,
    escribir,
    existe
} from '../../Funciones/HelpersHgi360PW.js';
import { testAdminConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * INC090 - Herramientas > Usuarios: se crea un usuario nuevo, se ingresa con él (selección de módulo WMS)
 * y se elimina. Usuario y clave de prueba vienen del archivo legacy.
 */
const GRID = 'gridUsuarios';
const USUARIO_NUEVO = 'UsuarioNuevo1';
const NOMBRE_USUARIO = 'PruebaUsuarioNuevo1';
const CLAVE_USUARIO = 'Calidad2026*';
const EMAIL_USUARIO = 'cvasquez@hgi.com';
const VENDEDOR_USUARIO = '01 Vendedor 01';

async function camposVisibles(page) {
    return page.evaluate(() => Array.from(document.querySelectorAll('[id]'))
        .filter(n => n.getClientRects().length && /usuario/i.test(n.id) && /^(txt|Str|Gestion|Usuarios)/.test(n.id))
        .map(n => n.id)
        .slice(0, 30)
        .join(', '));
}

async function escribirCampoUsuario(page, nombre, valor, ...ids) {
    const sel = page.locator(ids.map(id => `input#${id}, #${id} input.dx-texteditor-input`).join(', '))
        .filter({ visible: true }).first();
    if (!await existe(sel, 5000)) {
        expect(false, `No se encontró el campo ${nombre} del usuario. Campos: ${await camposVisibles(page)}`).toBeTruthy();
    }
    await escribir(sel, valor);
}

test.describe('Prueba Usuario Nuevo INC090 Admin - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('INC090 - Crear usuario nuevo', async ({ page }) => {
        await ingresarAplicacion(page, testAdminConfig);
        await abrirHerramientas360(page, 'Usuarios');
        await eliminarFilaSiExiste360(page, GRID, USUARIO_NUEVO);
        await nuevoRegistroGrid360(page, GRID);
        await escribirCampoUsuario(page, 'Usuario', USUARIO_NUEVO, 'StrIdUsuario', 'txtUsuarios_StrIdUsuario');
        await escribirCampoUsuario(page, 'Nombre', NOMBRE_USUARIO, 'Gestion_Usuario_Nombre', 'txtUsuarios_StrNombre');
        await escribirCampoUsuario(page, 'Correo', EMAIL_USUARIO, 'txtUsuarios_StrMail');
        if (await page.locator('#Usuarios_Vendedor').count() > 0) {
            await elegirEnLookup360(page, '#Usuarios_Vendedor', VENDEDOR_USUARIO);
        }
        await escribirCampoUsuario(page, 'Clave', CLAVE_USUARIO, 'txtUsuarios_StrClave_cursor_', 'txtUsuarios_StrClave');
        const activo = page.locator('#txtUsuario_Activo, #txtUsuarios_Activo').filter({ visible: true });
        if (await activo.count() > 0 && await activo.getAttribute('aria-checked') !== 'true') {
            await activo.locator('.dx-checkbox-icon').click();
        }
        await page.locator('[id^="BtnGuardar"]').filter({ visible: true }).first().click();
        await page.waitForTimeout(3000);

        const adicional = page.locator('.swal2-popup').filter({ visible: true }).filter({ hasText: /Registro guardado/i });
        if (await adicional.count() > 0) {
            await adicional.locator('button').filter({ hasText: /^\s*No\s*$/ }).click();
            await page.waitForTimeout(2000);
        }
        const error = page.locator('.erp-toast[data-type="error"], .erp-form-error__text, .swal2-popup').filter({ visible: true });
        if (await error.count() > 0) {
            expect(false, `No se guardó el usuario: ${(await error.first().innerText()).replace(/\s+/g, ' ').trim()}`).toBeTruthy();
        }
        await buscarEnGrid360(page, GRID, USUARIO_NUEVO);
        await expect(filaGrid360(page, GRID, USUARIO_NUEVO), `El usuario ${USUARIO_NUEVO} no aparece en la lista`)
            .toBeAttached({ timeout: 15000 });
        await cerrarSesion360(page);
    });

    test('INC090 - Ingreso con usuario nuevo en WMS', async ({ page }) => {
        await ingresarAplicacion(page, { ...testAdminConfig, usuario: USUARIO_NUEVO, clave: CLAVE_USUARIO });
        const wms = page.locator('*').filter({ visible: true }).filter({ hasText: textoExacto('WMS') });
        await expect(wms.first(), 'No aparece el módulo WMS en la selección de módulo del usuario nuevo')
            .toBeAttached({ timeout: 20000 });
        await wms.first().click();
        await page.locator('#BtnContinuarSeleccionModulo_HGI360, button')
            .filter({ visible: true })
            .filter({ hasText: /Ingresar|Continuar/ })
            .first()
            .click();
        await expect(page.locator('#divpanelmaster .dropdown-toggle.erp-user-trigger'),
            'No ingresó al módulo WMS con el usuario nuevo')
            .toBeAttached({ timeout: 30000 });
        await cerrarSesion360(page);
    });

    test('INC090 - Eliminar usuario nuevo', async ({ page }) => {
        await ingresarAplicacion(page, testAdminConfig);
        await abrirHerramientas360(page, 'Usuarios');
        await eliminarFilaSiExiste360(page, GRID, USUARIO_NUEVO);
        await buscarEnGrid360(page, GRID, USUARIO_NUEVO);
        await expect(filaGrid360(page, GRID, USUARIO_NUEVO), `El usuario ${USUARIO_NUEVO} sigue en la lista`)
            .toHaveCount(0, { timeout: 10000 });
        await cerrarSesion360(page);
    });
});