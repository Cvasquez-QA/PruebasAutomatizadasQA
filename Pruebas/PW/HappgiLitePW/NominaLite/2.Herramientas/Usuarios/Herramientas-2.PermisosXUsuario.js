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
    existe,
    localizar
} from '../../../../../../Funciones/HelpersHappgiPW.js';

const USUARIO_CODIGO = 'MiUsuarioQA';
const USUARIO = 'MiUsuarioQA - NombreMiUsuarioQA';
const OPCION_EXTRA = 'VALIDACIÓN CAMPOS';
const GRUPO_GENERAL = 'General';

const activarPermisoSiEsNecesario = async (page, selectorPermiso) => {
    if ((await localizar(page, selectorPermiso).first().getAttribute('aria-checked')) === 'false') {
        await page.locator(`${selectorPermiso} .dx-checkbox-icon`).first().click();
    }
};

async function ejecutarPrueba(page, config, ingresar) {
    await ingresar(page, config);
    await abrirHerramientas(page, 'PERMISOS X USUARIO');
    await page.locator('#UsuariosPermisos_Usuario .dx-lookup-field').first().click();

    await escribir(
        page.locator('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input'),
        USUARIO_CODIGO,
        {
            reemplazar: false
        }
    );

    await seleccionarOpcion(page, USUARIO);
    await page.locator('#Consultar_25 .dx-checkbox-icon').first().dblclick();
    await page.waitForTimeout(2000);
    await page.locator('#Editar_25 .dx-checkbox-icon').first().click();
    await page.waitForTimeout(2000);
    await page.locator('#Crear_25 .dx-checkbox-icon').first().click();
    await activarPermisoSiEsNecesario(page, '#Consultar_25');
    await activarPermisoSiEsNecesario(page, '#Editar_25');
    await activarPermisoSiEsNecesario(page, '#Crear_25');
    await activarPermisoSiEsNecesario(page, '#Eliminar_25');
    await activarPermisoSiEsNecesario(page, '#Anular_25');
    await activarPermisoSiEsNecesario(page, '#Imprimir_25');
    await activarPermisoSiEsNecesario(page, '#Gestion_25');
    await activarPermisoSiEsNecesario(page, '#Servicios_25');
    await page.waitForTimeout(2000);
    await page.locator('#tabs_UsuariosPermisos_extras').first().click();
    if (await existe(page.locator('#grid_opc_extras_usuario .dx-link.dx-link-delete.dx-icon-trash.dx-link-icon'))) {
        await page
            .locator('#grid_opc_extras_usuario .dx-link.dx-link-delete.dx-icon-trash.dx-link-icon')
            .first()
            .click();

        await page
            .locator('div')
            .filter({
                hasText: 'Sí'
            })
            .nth(9)
            .click();
    }
    await page.locator('#grid_opc_extras_usuario .dx-icon.dx-icon-edit-button-addrow').first().click();
    await page.locator('#grid_opc_extras_usuario .dx-dropdowneditor-icon').nth(10).click();
    await seleccionarOpcion(page, OPCION_EXTRA);
    await page.locator('#grid_opc_extras_usuario .dx-checkbox-icon').first().click();
    await page.locator('#grid_opc_extras_usuario .dx-checkbox-icon').nth(1).click();
    await page.locator('#grid_opc_extras_usuario .dx-checkbox-icon').nth(2).click();
    await page.locator('#grid_opc_extras_usuario .dx-checkbox-icon').nth(3).click();
    await page.locator('#grid_opc_extras_usuario .dx-checkbox-icon').nth(4).click();
    await page.locator('#grid_opc_extras_usuario .dx-checkbox-icon').nth(5).click();
    await page.locator('#grid_opc_extras_usuario .dx-checkbox-icon').nth(6).click();
    await page.locator('#grid_opc_extras_usuario .dx-checkbox-icon').nth(7).click();

    await page
        .locator('#grid_opc_extras_usuario [class^="dx-widget dx-button-mode-contained dx-button-norma"]')
        .nth(11)
        .click();

    await seleccionarOpcion(page, GRUPO_GENERAL);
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
        .nth(1)
        .click();

    await page.waitForTimeout(2000);
    await cerrarPestana(page);
    await abrirHerramientas(page, 'PERMISOS X USUARIO');
    await page.locator('#UsuariosPermisos_Usuario .dx-lookup-field').first().click();

    await escribir(
        page.locator('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input'),
        USUARIO_CODIGO,
        {
            reemplazar: false
        }
    );

    await seleccionarOpcion(page, USUARIO);

    await expect(
        page
            .locator('#grid_opc_extras_usuario td')
            .filter({
                hasText: OPCION_EXTRA
            })
            .first(),
        'no se guardaron los datos'
    ).toBeAttached();

    await page.locator('#tabs_UsuariosPermisos_geneal').first().click();
    await page.waitForTimeout(2000);
    await expect(page.locator('#Consultar_25').first(), 'El sistema no guardó el cambio').toHaveAttribute(
        'aria-checked',
        'true'
    );
    await expect(page.locator('#Editar_25').first(), 'El sistema no guardó el cambio').toHaveAttribute(
        'aria-checked',
        'true'
    );
    await expect(page.locator('#Crear_25').first(), 'El sistema no guardó el cambio').toHaveAttribute(
        'aria-checked',
        'true'
    );
    await expect(page.locator('#Eliminar_25').first(), 'El sistema no guardó el cambio').toHaveAttribute(
        'aria-checked',
        'true'
    );
    await expect(page.locator('#Anular_25').first(), 'El sistema no guardó el cambio').toHaveAttribute(
        'aria-checked',
        'true'
    );
    await expect(page.locator('#Imprimir_25').first(), 'El sistema no guardó el cambio').toHaveAttribute(
        'aria-checked',
        'true'
    );
    await expect(page.locator('#Gestion_25').first(), 'El sistema no guardó el cambio').toHaveAttribute(
        'aria-checked',
        'true'
    );
    await page.waitForTimeout(3000);
    await cerrarSesion(page);
}

test.describe('Permisos por usuario Happgi Nómina - Mi Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiNominaConfig.pagina);
    });

    test('Mi Happgi - Prueba Permisos x Usuario CRUD', async ({ page }) => {
        await ejecutarPrueba(page, miHappgiNominaConfig, ingresarAplicacionMiHappgi);
    });
});

test.describe('Permisos por usuario Happgi Nómina - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteNominaConfig.pagina);
    });

    test('Test HappgiLite - Prueba Permisos x Usuario CRUD', async ({ page }) => {
        await ejecutarPrueba(page, testHappgiLiteNominaConfig, ingresarAplicacion);
    });
});
