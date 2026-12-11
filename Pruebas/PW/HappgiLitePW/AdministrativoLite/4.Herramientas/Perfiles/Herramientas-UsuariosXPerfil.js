import {
    test,
    expect,
    abrirHerramientas,
    cerrarSesion,
    filtrarPor,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    seleccionarOpcion,
    cerrarPestana,
    selectorOpcion,
    existe
} from '../../../../../../Funciones/HelpersHappgiPW.js';
import { miHappgiAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiLiteAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Se busca por el código: la descripción depende de si la prueba de Perfiles alcanzó a editarla
const PERFIL = '0001 - ';
const USUARIO = 'H11';
const USUARIO_TEXTO = 'H11 - H11';
const FILTRO_USUARIO = 'h11';

async function ejecutarPruebaUsuariosXPerfil(page, config, ingresar) {
    await ingresar(page, config);
    await abrirHerramientas(page, 'USUARIOS X PERFIL');
    await page.locator('#txtUsuariosPerfil_Perfil .dx-lookup-field').first().click();
    await seleccionarOpcion(page, PERFIL);
    await page.locator('#gridUsuariosPerfil .dx-icon.dx-icon-edit-button-addrow').first().click();
    await page.locator('#gridUsuariosPerfil .dx-dropdowneditor-icon').nth(2).click();
    await page.waitForTimeout(6000);
    await seleccionarOpcion(page, USUARIO);
    await page.locator('#gridUsuariosPerfil .dx-link.dx-link-save.dx-icon-save.dx-link-icon').first().click();
    await page.waitForTimeout(3000);

    await page
        .locator('button')
        .filter({
            hasText: 'Aceptar'
        })
        .first()
        .click();

    await page.waitForTimeout(3000);

    await cerrarPestana(page);
    await abrirHerramientas(page, 'USUARIOS X PERFIL');
    await page.locator('#txtUsuariosPerfil_Perfil .dx-lookup-field').first().click();
    await seleccionarOpcion(page, PERFIL);
    await page.locator('#gridUsuariosPerfil .dx-texteditor-input').first().click();
    await page.waitForTimeout(9000);
    await seleccionarOpcion(page, USUARIO_TEXTO);
    await page.waitForTimeout(9000);
    await page.locator('#gridUsuariosPerfil .dx-link.dx-link-edit.dx-icon-edit.dx-link-icon').first().click();
    await page.locator('#gridUsuariosPerfil .dx-checkbox-icon').first().click();
    await page.locator('#gridUsuariosPerfil .dx-link.dx-link-save.dx-icon-save.dx-link-icon').first().click();

    await page
        .locator('button')
        .filter({
            hasText: 'Aceptar'
        })
        .first()
        .click();

    await page.waitForTimeout(9000);

    await cerrarPestana(page);
    await abrirHerramientas(page, 'USUARIOS X PERFIL');
    await page.locator('#txtUsuariosPerfil_Perfil .dx-lookup-field').first().click();
    await seleccionarOpcion(page, PERFIL);
    await page.locator('#gridUsuariosPerfil .dx-texteditor-input').first().click();
    await page.waitForTimeout(3000);
    await seleccionarOpcion(page, USUARIO_TEXTO);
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
        .first()
        .click();

    await cerrarPestana(page);
    await cerrarSesion(page);
}

async function ejecutarPruebaPermisosDesdePestaAUsuario(page, config, ingresar) {
    await ingresar(page, config);
    await abrirHerramientas(page, 'USUARIOS X PERFIL');
    await page.locator('#txtUsuariosPerfil_Perfil_Usuario .dx-radiobutton-icon').nth(1).click();
    await page.locator('#txtUsuariosPerfil_Usuario .dx-lookup-field').first().click();

    await filtrarPor(page, FILTRO_USUARIO);
    await page.waitForTimeout(200);
    await seleccionarOpcion(page, USUARIO_TEXTO);
    var existePerfil = existe(selectorOpcion(page, page, PERFIL));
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
            .first()
            .click();

        await page.waitForTimeout(2000);

        await cerrarPestana(page);
        await abrirHerramientas(page, 'USUARIOS X PERFIL');
        await page.locator('#txtUsuariosPerfil_Perfil_Usuario .dx-radio-value-container').nth(1).click();
        await page.locator('#txtUsuariosPerfil_Usuario .dx-lookup-field').first().click();
        await page.waitForTimeout(2000);
        await seleccionarOpcion(page, USUARIO_TEXTO);
        await page.waitForTimeout(2000);
        await page.locator('#gridUsuariosPerfil .dx-texteditor-input').first().click();
        await seleccionarOpcion(page, PERFIL);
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
            .first()
            .click();
    }
    await page.waitForTimeout(3000);
    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba Herramientas Permisos - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteAdminConfig.pagina);
    });

    test('Prueba Herramientas - Usuarios x Perfil - Test HappgiLite', async ({ page }) => {
        await ejecutarPruebaUsuariosXPerfil(page, testHappgiLiteAdminConfig, ingresarAplicacion);
    });

    test('Prueba Permisos desde pestaña Usuario - Test HappgiLite', async ({ page }) => {
        await ejecutarPruebaPermisosDesdePestaAUsuario(page, testHappgiLiteAdminConfig, ingresarAplicacion);
    });

    // fixture `Prueba Herramientas Permisos - MiHappgi`
    //     .page(miHappgiAdminConfig.pagina);

    // test('Prueba Herramientas - Usuarios x Perfil - MiHappgi', async t => {
    //     await ejecutarPruebaUsuariosXPerfil(t, miHappgiAdminConfig, ingresarAplicacionMiHappgi);
    // });

    // test('Prueba Permisos desde pestaña Usuario - MiHappgi', async t => {
    //     await ejecutarPruebaPermisosDesdePestaAUsuario(t, miHappgiAdminConfig, ingresarAplicacionMiHappgi);
    // });
});
