import {
    test,
    expect,
    cerrarPestana,
    cerrarSesion,
    ingresarAplicacion,
    abrirHerramientas,
    ingresarAplicacionMiHappgi
} from '../../../../../../Funciones/HelpersHappgiPW.js';
import { testHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

async function ejecutarPruebaCrearPermisosXUsuario(page, config, ingresar) {
    await ingresar(page, config);
    await abrirHerramientas(page, 'PERMISOS X USUARIO');
    await page.waitForTimeout(2000);
    await page.locator('#txt_lista_UsuariosPermisos_Usuario .dx-lookup-field').first().click();
    await page.keyboard.press('m');
    await page.keyboard.press('i');
    await page.waitForTimeout(2000);

    await page
        .locator('div')
        .filter({
            hasText: 'MiUsuarioQA - NombreMiUsuarioQA'
        })
        .nth(9)
        .click();

    await page.locator('#treeListOpcionesPermisos .dx-treelist-empty-space.dx-treelist-collapsed').first().click();
    await page.locator('#Consultar_23 .dx-checkbox-icon').first().click();
    await page.locator('#Editar_23101 .dx-checkbox-icon').first().click();
    await page.locator('#Crear_23102 .dx-checkbox-icon').first().click();
    await page.locator('#Eliminar_231023 .dx-checkbox-icon').first().click();
    await page.locator('#Anular_23103 .dx-checkbox-icon').first().click();
    await page.locator('#Imprimir_23104 .dx-checkbox-icon').first().click();
    await page.locator('#Gestion_23105 .dx-checkbox-icon').first().click();
    await page.locator('#Servicios_23106 .dx-checkbox-icon').first().click();
    await page.waitForTimeout(2000);
    await page.locator('#tabs_UsuariosPermisos_extras').first().click();
    await page.locator('#grid_opc_extras_usuario .dx-icon.dx-icon-edit-button-addrow').first().click();
    await page.locator('#grid_opc_extras_usuario .dx-dropdowneditor-icon').nth(10).click();

    await page
        .locator('div')
        .filter({
            hasText: 'FACTURA DE VENTA ELECTRÓNICA'
        })
        .nth(9)
        .click();

    await page.locator('#grid_opc_extras_usuario .dx-checkbox-icon').first().click();
    await page.locator('#grid_opc_extras_usuario .dx-checkbox-icon').nth(1).click();
    await page.locator('#grid_opc_extras_usuario .dx-checkbox-icon').nth(2).click();
    await page.locator('#grid_opc_extras_usuario .dx-checkbox-icon').nth(3).click();
    await page.locator('#grid_opc_extras_usuario .dx-checkbox-icon').nth(4).click();
    await page.locator('#grid_opc_extras_usuario .dx-checkbox-icon').nth(5).click();
    await page.locator('#grid_opc_extras_usuario .dx-checkbox-icon').nth(6).click();
    await page.locator('#grid_opc_extras_usuario .dx-checkbox-icon').nth(7).click();
    await page.locator('#grid_opc_extras_usuario .dx-dropdowneditor-icon').nth(11).click();

    await page
        .locator('div')
        .filter({
            hasText: 'General'
        })
        .nth(36)
        .click();

    await page.locator('#grid_opc_extras_usuario .dx-link.dx-link-save.dx-icon-save.dx-link-icon').first().click();
    await page.waitForTimeout(2000);

    await page
        .locator('#BtnGuardarPermisosUsuario span')
        .filter({
            hasText: 'Guardar'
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
    await abrirHerramientas(page, 'PERMISOS X USUARIO');
    await page.locator('#txt_lista_UsuariosPermisos_Usuario .dx-lookup-field').first().click();
    await page.keyboard.press('m');
    await page.keyboard.press('i');
    await page.waitForTimeout(2000);

    await page
        .locator('div')
        .filter({
            hasText: 'MiUsuarioQA - NombreMiUsuarioQA'
        })
        .nth(9)
        .click();

    await page.locator('#tabs_UsuariosPermisos_extras').first().click();
    await page.locator('#tabs_UsuariosPermisos_content_extras .nav.nav-tabs').first().click();
    await page.keyboard.press('Enter');
    await page.locator('#grid_opc_extras_usuario .dx-link.dx-link-edit.dx-icon-edit.dx-link-icon').first().click();
    await page.locator('#grid_opc_extras_usuario .dx-checkbox-icon').first().click();
    await page.locator('#grid_opc_extras_usuario .dx-checkbox-icon').nth(1).click();
    await page.locator('#grid_opc_extras_usuario .dx-checkbox-icon').nth(2).click();
    await page.locator('#grid_opc_extras_usuario .dx-checkbox-icon').nth(3).click();
    await page.locator('#grid_opc_extras_usuario .dx-checkbox-icon').nth(4).click();
    await page.locator('#grid_opc_extras_usuario .dx-checkbox-icon').nth(5).click();
    await page.locator('#grid_opc_extras_usuario .dx-checkbox-icon').nth(6).click();
    await page.locator('#grid_opc_extras_usuario .dx-checkbox-icon').nth(7).click();
    await page.locator('#grid_opc_extras_usuario .dx-link.dx-link-save.dx-icon-save.dx-link-icon').first().click();

    await page
        .locator('#BtnGuardarPermisosUsuario span')
        .filter({
            hasText: 'Guardar'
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
    await abrirHerramientas(page, 'PERMISOS X USUARIO');
    await page.locator('#txt_lista_UsuariosPermisos_Usuario .dx-lookup-field').first().click();
    await page.keyboard.press('m');
    await page.keyboard.press('i');
    await page.waitForTimeout(2000);

    await page
        .locator('div')
        .filter({
            hasText: 'MiUsuarioQA - NombreMiUsuarioQA'
        })
        .nth(9)
        .click();

    await page.locator('#tabs_UsuariosPermisos_extras').first().click();
    await page.locator('#tabs_UsuariosPermisos_content_extras .nav.nav-tabs').first().click();
    await page.keyboard.press('Enter');

    await page.locator('#grid_opc_extras_usuario .dx-link.dx-link-delete.dx-icon-trash.dx-link-icon').first().click();

    await page
        .locator('span')
        .filter({
            hasText: 'Sí'
        })
        .first()
        .click();

    await page
        .locator('#BtnGuardarPermisosUsuario span')
        .filter({
            hasText: 'Guardar'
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

    await page.waitForTimeout(3000);
    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba - Test Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiPosConfig.pagina);
    });

    test('Prueba crear permisos x usuario - Test Happgi', async ({ page }) => {
        await ejecutarPruebaCrearPermisosXUsuario(page, testHappgiPosConfig, ingresarAplicacion);
    });
});

test.describe('Prueba - MiHappgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiPosConfig.pagina);
    });

    test('Prueba crear permisos x usuario - MiHappgi', async ({ page }) => {
        await ejecutarPruebaCrearPermisosXUsuario(page, miHappgiPosConfig, ingresarAplicacionMiHappgi);
    });
});
