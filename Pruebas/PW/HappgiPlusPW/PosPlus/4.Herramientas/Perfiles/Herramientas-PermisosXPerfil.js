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

async function ejecutarPruebaHerramientasPermisosXPerfil(page, config, ingresar) {
    await ingresar(page, config);
    await abrirHerramientas(page, 'PERMISOS X PERFIL');
    await page.waitForTimeout(3000);
    await page.locator('#PermisosPerfil_Perfil .dx-lookup-field').first().click();

    await page
        .locator('div')
        .filter({
            hasText: '0001 - MiNuevaDescPerfilQA2'
        })
        .nth(9)
        .click();

    await page.waitForTimeout(3000);

    await page
        .locator('#treeListOpcionesPermisosPerfil .dx-treelist-empty-space.dx-treelist-collapsed')
        .first()
        .click();

    await page.locator('#Consultar_23 .dx-checkbox-icon').first().click();
    await page.locator('#Editar_23101 .dx-checkbox-icon').first().click();
    await page.locator('#Crear_23102 .dx-checkbox-icon').first().click();
    await page.locator('#Eliminar_231023 .dx-checkbox-icon').first().click();
    await page.locator('#Anular_23103 .dx-checkbox-icon').first().click();
    await page.locator('#Imprimir_23104 .dx-checkbox-icon').first().click();
    await page.locator('#Gestion_23105 .dx-checkbox-icon').first().click();
    await page.locator('#Servicios_23106 .dx-checkbox-icon').first().click();

    await page
        .locator('#BtnGuardarPermisosPerfil span')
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
    await cerrarSesion(page);
}

test.describe('Prueba - Test Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiPosConfig.pagina);
    });

    test('Prueba Herramientas - Permisos x Perfil - Test Happgi', async ({ page }) => {
        await ejecutarPruebaHerramientasPermisosXPerfil(page, testHappgiPosConfig, ingresarAplicacion);
    });
});

test.describe('Prueba - MiHappgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiPosConfig.pagina);
    });

    test('Prueba Herramientas - Permisos x Perfil - MiHappgi', async ({ page }) => {
        await ejecutarPruebaHerramientasPermisosXPerfil(page, miHappgiPosConfig, ingresarAplicacionMiHappgi);
    });
});
