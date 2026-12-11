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
    seleccionarOpcion
} from '../../../../../../Funciones/HelpersHappgiPW.js';

const PERFIL = '0001 - MiNuevaDescPerfilQA2';
const PERFIL_DESCRIPCION = 'MiNuevaDescPerfilQA2';
const OPCION_EXTRA = 'VALIDACIÓN CAMPOS';
const GRUPO_GENERAL = 'General';

async function ejecutarPrueba(page, config, ingresar) {
    await ingresar(page, config);
    await abrirHerramientas(page, 'PERMISOS X PERFIL');
    await page.waitForTimeout(3000);
    await page.locator('#PermisosPerfil_Perfil .dx-lookup-field').first().click();
    await seleccionarOpcion(page, PERFIL);
    await page.waitForTimeout(2000);
    await page.locator('#Consultar_25 .dx-checkbox-icon').first().click();
    await page.locator('#Editar_25 .dx-checkbox-icon').first().click();
    await page.locator('#Crear_25 .dx-checkbox-icon').first().click();
    await page.locator('#Eliminar_25 .dx-checkbox-icon').first().click();
    await page.locator('#Imprimir_25 .dx-checkbox-icon').first().click();
    await page.locator('#tabs_PerfilPermisos_extras').first().click();
    await page.locator('#grid_opc_extras_perfil .dx-icon.dx-icon-edit-button-addrow').first().click();
    await page.locator('#grid_opc_extras_perfil .dx-dropdowneditor-icon').nth(10).click();
    await seleccionarOpcion(page, OPCION_EXTRA);
    await page.locator('#grid_opc_extras_perfil .dx-checkbox-icon').first().click();
    await page.locator('#grid_opc_extras_perfil .dx-checkbox-icon').nth(1).click();
    await page.locator('#grid_opc_extras_perfil .dx-checkbox-icon').nth(2).click();
    await page.locator('#grid_opc_extras_perfil .dx-checkbox-icon').nth(3).click();
    await page.locator('#grid_opc_extras_perfil .dx-checkbox-icon').nth(5).click();
    await page.locator('#grid_opc_extras_perfil .dx-texteditor-input').nth(11).click();
    await seleccionarOpcion(page, GRUPO_GENERAL);
    await page.locator('#grid_opc_extras_perfil .dx-link.dx-link-save.dx-icon-save.dx-link-icon').first().click();

    await page
        .locator('#BtnGuardarPermisosPerfil div')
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
    await abrirHerramientas(page, 'PERMISOS X PERFIL');
    await page.locator('#PermisosPerfil_Perfil .dx-lookup-field').first().click();
    await seleccionarOpcion(page, PERFIL);

    await page
        .locator('#TabsMenu div')
        .filter({
            hasText: PERFIL_DESCRIPCION
        })
        .nth(3)
        .click();

    await cerrarSesion(page);
}

test.describe('Permisos por perfil Happgi Nómina - Mi Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiNominaConfig.pagina);
    });

    test('Mi Happgi - Prueba Permisos x Perfil CRUD', async ({ page }) => {
        await ejecutarPrueba(page, miHappgiNominaConfig, ingresarAplicacionMiHappgi);
    });
});

test.describe('Permisos por perfil Happgi Nómina - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteNominaConfig.pagina);
    });

    test('Test HappgiLite - Prueba Permisos x Perfil CRUD', async ({ page }) => {
        await ejecutarPrueba(page, testHappgiLiteNominaConfig, ingresarAplicacion);
    });
});
