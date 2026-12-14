import {
    test,
    expect,
    abrirHerramientas,
    cerrarSesion,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    seleccionarOpcion,
    cerrarPestana
} from '../../../../../../Funciones/HelpersHappgiPW.js';
import { miHappgiContableConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiLiteContableConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Contable (14-dic-2026): las opciones del árbol de permisos son 24 (Contabilidad) y 24201-24206 (Maestros); en
// Administrativo eran 23/231xx. La lista de usuarios falla con "Método no encontrado ...ConsultaInactivos()"
// (hallazgo del ERP), así que esta prueba falla mientras siga ese error.
const USUARIO_TEXTO = 'MiUsuarioQA - NombreMiUsuarioQA';
const TRANSACCION = 'FACTURA DE VENTA ELECTRÓNICA';
const GENERAL = 'General';

async function ejecutarPrueba(page, config, ingresar) {
    await ingresar(page, config);
    await abrirHerramientas(page, 'PERMISOS X USUARIO');
    await page.waitForTimeout(2000);
    await page.locator('#UsuariosPermisos_Usuario .dx-lookup-field').first().click();
    await page.keyboard.press('m');
    await page.keyboard.press('i');
    await page.waitForTimeout(2000);
    await seleccionarOpcion(page, USUARIO_TEXTO);
    await page.locator('#treeListOpcionesPermisos .dx-treelist-empty-space.dx-treelist-collapsed').first().click();
    await page.locator('#Consultar_24 .dx-checkbox-icon').first().click();
    await page.locator('#Editar_24201 .dx-checkbox-icon').first().click();
    await page.locator('#Crear_24202 .dx-checkbox-icon').first().click();
    await page.locator('#Eliminar_24203 .dx-checkbox-icon').first().click();
    await page.locator('#Anular_24204 .dx-checkbox-icon').first().click();
    await page.locator('#Imprimir_24205 .dx-checkbox-icon').first().click();
    await page.locator('#Gestion_24206 .dx-checkbox-icon').first().click();
    await page.locator('#Servicios_24201 .dx-checkbox-icon').first().click();
    await page.waitForTimeout(2000);
    await page.locator('#tabs_UsuariosPermisos_extras').first().click();
    await page.locator('#grid_opc_extras_usuario .dx-icon.dx-icon-edit-button-addrow').first().click();
    await page.locator('#grid_opc_extras_usuario .dx-dropdowneditor-icon').nth(10).click();
    await seleccionarOpcion(page, TRANSACCION);
    await page.locator('#grid_opc_extras_usuario .dx-checkbox-icon').first().click();
    await page.locator('#grid_opc_extras_usuario .dx-checkbox-icon').nth(1).click();
    await page.locator('#grid_opc_extras_usuario .dx-checkbox-icon').nth(2).click();
    await page.locator('#grid_opc_extras_usuario .dx-checkbox-icon').nth(3).click();
    await page.locator('#grid_opc_extras_usuario .dx-checkbox-icon').nth(4).click();
    await page.locator('#grid_opc_extras_usuario .dx-checkbox-icon').nth(5).click();
    await page.locator('#grid_opc_extras_usuario .dx-checkbox-icon').nth(6).click();
    await page.locator('#grid_opc_extras_usuario .dx-checkbox-icon').nth(7).click();
    await page.locator('#grid_opc_extras_usuario .dx-dropdowneditor-icon').nth(11).click();
    await seleccionarOpcion(page, GENERAL);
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
    await page.locator('#UsuariosPermisos_Usuario .dx-lookup-field').first().click();
    await page.keyboard.press('m');
    await page.keyboard.press('i');
    await page.waitForTimeout(2000);
    await seleccionarOpcion(page, USUARIO_TEXTO);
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
    await page.locator('#UsuariosPermisos_Usuario .dx-lookup-field').first().click();
    await page.keyboard.press('m');
    await page.keyboard.press('i');
    await page.waitForTimeout(2000);
    await seleccionarOpcion(page, USUARIO_TEXTO);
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

test.describe('Prueba Permisos x Usuario - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteContableConfig.pagina);
    });

    test('Prueba crear permisos x usuario - Test HappgiLite', async ({ page }) => {
        await ejecutarPrueba(page, testHappgiLiteContableConfig, ingresarAplicacion);
    });

    // fixture `Prueba Permisos x Usuario - MiHappgi`
    //     .page(miHappgiContableConfig.pagina);

    // test('Prueba crear permisos x usuario - MiHappgi', async t => {
    //     await ejecutarPrueba(t, miHappgiContableConfig, ingresarAplicacionMiHappgi);
    // });
});
