import {
    test,
    expect,
    cerrarPestana,
    cerrarSesion,
    ingresarAplicacion,
    abrirHerramientas,
    ingresarAplicacionMiHappgi,
    escribir,
    existe
} from '../../../../../../Funciones/HelpersHappgiPW.js';
import { testHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

async function ejecutarPruebaHerramientasUsuariosXPerfil(page, config, ingresar) {
    await ingresar(page, config);
    await abrirHerramientas(page, 'USUARIOS X PERFIL');
    await page.locator('#txtUsuariosPerfil_Perfil .dx-lookup-field').first().click();

    await page
        .locator('div')
        .filter({
            hasText: '0001 - MiNuevaDescPerfilQA2'
        })
        .nth(9)
        .click();

    await page.locator('#gridUsuariosPerfil .dx-icon.dx-icon-edit-button-addrow').first().click();
    await page.locator('#gridUsuariosPerfil .dx-dropdowneditor-icon').nth(2).click();
    await page.waitForTimeout(6000);

    await page
        .locator('.dx-item.dx-list-item')
        .locator('div')
        .filter({
            hasText: 'H11'
        })
        .first()
        .click();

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

    await page
        .locator('div')
        .filter({
            hasText: '0001 - MiNuevaDescPerfilQA2'
        })
        .nth(9)
        .click();

    await page.locator('#gridUsuariosPerfil .dx-texteditor-input').first().click();
    await page.waitForTimeout(9000);

    await page
        .locator('[data-bind="dxControlsDescendantBindings: true"] div')
        .filter({
            hasText: 'H11 - H11'
        })
        .nth(8)
        .click();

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

    await page
        .locator('div')
        .filter({
            hasText: '0001 - MiNuevaDescPerfilQA2'
        })
        .nth(9)
        .click();

    await page.locator('#gridUsuariosPerfil .dx-texteditor-input').first().click();
    await page.waitForTimeout(3000);

    await page
        .locator('[data-bind="dxControlsDescendantBindings: true"] div')
        .filter({
            hasText: 'H11 - H11'
        })
        .nth(8)
        .click();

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
async function ejecutarPruebaPermisosDesdePestaA(page, config, ingresar) {
    await ingresar(page, config);
    await abrirHerramientas(page, 'USUARIOS X PERFIL');
    await page.locator('#txtUsuariosPerfil_Perfil_Usuario .dx-radiobutton-icon').nth(1).click();
    await page.locator('#txtUsuariosPerfil_Usuario .dx-lookup-field').first().click();

    await escribir(page.locator('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input'), 'h11', {
        reemplazar: false
    });

    await page.waitForTimeout(200);

    await page
        .locator('div')
        .filter({
            hasText: 'H11 - H11'
        })
        .nth(9)
        .click();

    var existePerfil = existe(
        page
            .locator('[data-bind="dxControlsDescendantBindings: true"] div')
            .filter({
                hasText: '0001 - MiNuevaDescPerfilQA2'
            })
            .nth(8)
    );
    if (!existePerfil) {
        await page.locator('#gridUsuariosPerfil .dx-icon.dx-icon-edit-button-addrow').first().click();
        await page.locator('#gridUsuariosPerfil .dx-texteditor-input').nth(2).click();

        await page
            .locator('div')
            .filter({
                hasText: '0001 - MiNuevaDescPerfilQA2'
            })
            .nth(9)
            .click();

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

        await page
            .locator('div')
            .filter({
                hasText: 'H11 - H11'
            })
            .nth(9)
            .click();

        await page.waitForTimeout(2000);
        await page.locator('#gridUsuariosPerfil .dx-texteditor-input').first().click();

        await page
            .locator('div')
            .filter({
                hasText: '0001 - MiNuevaDescPerfilQA2'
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
            .first()
            .click();
    }
    await page.waitForTimeout(3000);
    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba - Test Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiPosConfig.pagina);
    });

    test('Prueba Herramientas - Usuarios x Perfil - Test Happgi', async ({ page }) => {
        await ejecutarPruebaHerramientasUsuariosXPerfil(page, testHappgiPosConfig, ingresarAplicacion);
    });

    test('Prueba Permisos desde pestaña Usuario - Test Happgi', async ({ page }) => {
        await ejecutarPruebaPermisosDesdePestaA(page, testHappgiPosConfig, ingresarAplicacion);
    });
});

test.describe('Prueba - MiHappgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiPosConfig.pagina);
    });

    test('Prueba Herramientas - Usuarios x Perfil - MiHappgi', async ({ page }) => {
        await ejecutarPruebaHerramientasUsuariosXPerfil(page, miHappgiPosConfig, ingresarAplicacionMiHappgi);
    });

    test('Prueba Permisos desde pestaña Usuario - MiHappgi', async ({ page }) => {
        await ejecutarPruebaPermisosDesdePestaA(page, miHappgiPosConfig, ingresarAplicacionMiHappgi);
    });
});
