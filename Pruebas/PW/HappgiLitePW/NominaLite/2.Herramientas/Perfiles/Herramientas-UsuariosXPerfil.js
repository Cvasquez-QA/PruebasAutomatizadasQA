import { miHappgiNominaConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiLiteNominaConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import {
    test,
    expect,
    abrirHerramientas,
    cerrarPestana,
    cerrarSesion,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    seleccionarOpcion,
    escribir,
    existe
} from '../../../../../../Funciones/HelpersHappgiPW.js';

const PERFIL = '0001 - MiNuevaDescPerfilQA2';
const USUARIO_H11_CODIGO = 'H11';
const USUARIO_H11 = 'H11 - H11';
const USUARIO_H21_CODIGO = 'h21';
const USUARIO_H21 = 'H21 - PRUEBA 21';

async function ejecutarPruebaUsuariosPorPerfil(page, config, ingresar) {
    await ingresar(page, config);
    await abrirHerramientas(page, 'USUARIOS X PERFIL');
    await page.locator('#txtUsuariosPerfil_Perfil .dx-lookup-field').first().click();
    await seleccionarOpcion(page, PERFIL);
    await page.locator('#gridUsuariosPerfil .dx-icon.dx-icon-edit-button-addrow').first().click();
    await page.locator('#gridUsuariosPerfil .dx-dropdowneditor-icon').nth(2).click();
    await page.waitForTimeout(6000);
    await seleccionarOpcion(page, USUARIO_H11_CODIGO);
    await page.locator('#gridUsuariosPerfil .dx-link.dx-link-save.dx-icon-save.dx-link-icon').first().click();
    await page.waitForTimeout(3000);

    await page
        .locator('button')
        .filter({
            hasText: 'Aceptar'
        })
        .nth(1)
        .click();

    await page.waitForTimeout(3000);
    await cerrarPestana(page);
    await abrirHerramientas(page, 'USUARIOS X PERFIL');
    await page.locator('#txtUsuariosPerfil_Perfil .dx-lookup-field').first().click();
    await seleccionarOpcion(page, PERFIL);
    await page.locator('#gridUsuariosPerfil .dx-texteditor-input').first().click();
    await page.waitForTimeout(9000);
    await seleccionarOpcion(page, USUARIO_H11);
    await page.waitForTimeout(9000);
    await page.locator('#gridUsuariosPerfil .dx-link.dx-link-edit.dx-icon-edit.dx-link-icon').first().click();
    await page.locator('#gridUsuariosPerfil .dx-checkbox-icon').first().click();
    await page.locator('#gridUsuariosPerfil .dx-link.dx-link-save.dx-icon-save.dx-link-icon').first().click();

    await page
        .locator('button')
        .filter({
            hasText: 'Aceptar'
        })
        .nth(1)
        .click();

    await page.waitForTimeout(9000);
    await cerrarPestana(page);
    await abrirHerramientas(page, 'USUARIOS X PERFIL');
    await page.locator('#txtUsuariosPerfil_Perfil .dx-lookup-field').first().click();
    await seleccionarOpcion(page, PERFIL);
    await page.locator('#gridUsuariosPerfil .dx-texteditor-input').first().click();
    await page.waitForTimeout(3000);
    await seleccionarOpcion(page, USUARIO_H11);
    await page.waitForTimeout(3000);
    await page.locator('#gridUsuariosPerfil .dx-link.dx-link-delete.dx-icon-trash.dx-link-icon').first().click();

    await page
        .locator('span')
        .filter({
            hasText: 'Sí'
        })
        .first()
        .click();

    await page
        .locator('button')
        .filter({
            hasText: 'Aceptar'
        })
        .nth(1)
        .click();

    await cerrarSesion(page);
}

//Prueba desde la pestaña de Usuario
async function ejecutarPruebaDesdePestanaUsuario(page, config, ingresar) {
    await ingresar(page, config);
    await abrirHerramientas(page, 'USUARIOS X PERFIL');
    await page.locator('#txtUsuariosPerfil_Perfil_Usuario .dx-radiobutton-icon').nth(1).click();
    await page.locator('#txtUsuariosPerfil_Usuario .dx-lookup-field').first().click();

    await escribir(
        page.locator('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input'),
        USUARIO_H11_CODIGO,
        {
            reemplazar: false
        }
    );

    await page.waitForTimeout(200);
    await seleccionarOpcion(page, USUARIO_H11);
    const existePerfil = await existe(
        page
            .locator('[data-bind="dxControlsDescendantBindings: true"] div')
            .filter({
                hasText: PERFIL
            })
            .nth(8)
    );
    if (!existePerfil) {
        await page.locator('#gridUsuariosPerfil .dx-icon.dx-icon-edit-button-addrow').first().click();
        await page.locator('#gridUsuariosPerfil .dx-texteditor-input').nth(2).click();
        await seleccionarOpcion(page, PERFIL);
        await page.locator('#gridUsuariosPerfil .dx-link.dx-link-save.dx-icon-save.dx-link-icon').first().click();

        await page
            .locator('button')
            .filter({
                hasText: 'Aceptar'
            })
            .nth(1)
            .click();

        await page.waitForTimeout(2000);
        await cerrarPestana(page);
        await abrirHerramientas(page, 'USUARIOS X PERFIL');
        await page.waitForTimeout(2000);
        await page.locator('#txtUsuariosPerfil_Perfil_Usuario .dx-radio-value-container').nth(1).click();
        await page.locator('#txtUsuariosPerfil_Usuario .dx-lookup-field').first().click();
        await page.waitForTimeout(2000);
        await seleccionarOpcion(page, USUARIO_H11);
        await page.waitForTimeout(2000);
        await page.locator('#gridUsuariosPerfil .dx-texteditor-input').first().click();

        await page
            .locator('div')
            .filter({
                hasText: PERFIL
            })
            .nth(27)
            .click();

        await page.locator('#gridUsuariosPerfil .dx-link.dx-link-delete.dx-icon-trash.dx-link-icon').first().click();

        await page
            .locator('div')
            .filter({
                hasText: 'Sí'
            })
            .nth(9)
            .click();

        await page
            .locator('button')
            .filter({
                hasText: 'Aceptar'
            })
            .nth(1)
            .click();
    }
    await cerrarPestana(page);
    await page.waitForTimeout(3000);
    await cerrarSesion(page);
}

async function ejecutarPruebaDesdePestanaUsuario2(page, config, ingresar) {
    await ingresar(page, config);
    await abrirHerramientas(page, 'USUARIOS X PERFIL');
    await page.locator('#txtUsuariosPerfil_Perfil_Usuario .dx-radiobutton-icon').nth(1).click();
    await page.locator('#txtUsuariosPerfil_Usuario .dx-lookup-field').first().click();

    await escribir(
        page.locator('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input'),
        USUARIO_H21_CODIGO,
        {
            reemplazar: false
        }
    );

    await page.waitForTimeout(200);
    await seleccionarOpcion(page, USUARIO_H21);
    await page.waitForTimeout(2000);
    await page.locator('#gridUsuariosPerfil .dx-dropdowneditor-icon').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#gridUsuariosPerfil .dx-texteditor-input'), PERFIL, {
        reemplazar: false
    });

    await page.waitForTimeout(2000);
    const existePerfil = await existe(
        page
            .locator('[data-bind="dxControlsDescendantBindings: true"] div')
            .filter({
                hasText: PERFIL
            })
            .nth(8)
    );
    if (existePerfil) {
        await page.locator('#gridUsuariosPerfil .dx-link.dx-link-delete.dx-icon-trash.dx-link-icon').first().click();

        await page
            .locator('div')
            .filter({
                hasText: 'Sí'
            })
            .nth(9)
            .click();

        await page
            .locator('button')
            .filter({
                hasText: 'Aceptar'
            })
            .nth(1)
            .click();
    }
    await page.locator('#gridUsuariosPerfil .dx-icon.dx-icon-edit-button-addrow').first().click();
    await page.locator('#gridUsuariosPerfil .dx-texteditor-input').nth(2).click();
    await seleccionarOpcion(page, PERFIL);
    await page.locator('#gridUsuariosPerfil .dx-link.dx-link-save.dx-icon-save.dx-link-icon').first().click();

    await page
        .locator('button')
        .filter({
            hasText: 'Aceptar'
        })
        .nth(1)
        .click();

    await page.waitForTimeout(2000);
    await cerrarPestana(page);
    await abrirHerramientas(page, 'USUARIOS X PERFIL');
    await page.waitForTimeout(2000);
    await page.locator('#txtUsuariosPerfil_Perfil_Usuario .dx-radio-value-container').nth(1).click();
    await page.locator('#txtUsuariosPerfil_Usuario .dx-lookup-field').first().click();

    await escribir(
        page.locator('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input'),
        USUARIO_H21_CODIGO,
        {
            reemplazar: false
        }
    );

    await page.waitForTimeout(2000);
    await seleccionarOpcion(page, USUARIO_H21);
    await page.waitForTimeout(2000);
    await page.locator('#gridUsuariosPerfil .dx-texteditor-input').first().click();

    await page
        .locator('div')
        .filter({
            hasText: PERFIL
        })
        .nth(27)
        .click();

    await page.locator('#gridUsuariosPerfil .dx-link.dx-link-delete.dx-icon-trash.dx-link-icon').first().click();

    await page
        .locator('div')
        .filter({
            hasText: 'Sí'
        })
        .nth(9)
        .click();

    await page
        .locator('button')
        .filter({
            hasText: 'Aceptar'
        })
        .nth(1)
        .click();

    await cerrarPestana(page);
    await page.waitForTimeout(3000);
    await cerrarSesion(page);
}

test.describe('Usuarios por perfil Happgi Nómina - Mi Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiNominaConfig.pagina);
    });

    test('Mi Happgi - Prueba Usuarios x Perfil CRUD', async ({ page }) => {
        await ejecutarPruebaUsuariosPorPerfil(page, miHappgiNominaConfig, ingresarAplicacionMiHappgi);
    });

    test('Mi Happgi - Prueba desde la pestaña de Usuario', async ({ page }) => {
        await ejecutarPruebaDesdePestanaUsuario(page, miHappgiNominaConfig, ingresarAplicacionMiHappgi);
    });

    test('Mi Happgi - Prueba desde la pestaña de Usuario 2', async ({ page }) => {
        await ejecutarPruebaDesdePestanaUsuario2(page, miHappgiNominaConfig, ingresarAplicacionMiHappgi);
    });
});

test.describe('Usuarios por perfil Happgi Nómina - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteNominaConfig.pagina);
    });

    test('Test HappgiLite - Prueba Usuarios x Perfil CRUD', async ({ page }) => {
        await ejecutarPruebaUsuariosPorPerfil(page, testHappgiLiteNominaConfig, ingresarAplicacion);
    });

    test('Test HappgiLite - Prueba desde la pestaña de Usuario', async ({ page }) => {
        await ejecutarPruebaDesdePestanaUsuario(page, testHappgiLiteNominaConfig, ingresarAplicacion);
    });

    test('Test HappgiLite - Prueba desde la pestaña de Usuario 2', async ({ page }) => {
        await ejecutarPruebaDesdePestanaUsuario2(page, testHappgiLiteNominaConfig, ingresarAplicacion);
    });
});
