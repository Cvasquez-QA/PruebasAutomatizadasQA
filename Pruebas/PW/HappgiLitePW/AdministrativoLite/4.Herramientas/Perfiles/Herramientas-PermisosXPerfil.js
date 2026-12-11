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
import { miHappgiAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiLiteAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Se busca por el código: la descripción depende de si la prueba de Perfiles alcanzó a editarla
const PERFIL = '0001 - ';

async function ejecutarPrueba(page, config, ingresar) {
    await ingresar(page, config);
    await abrirHerramientas(page, 'PERMISOS X PERFIL');
    await page.waitForTimeout(3000);
    await page.locator('#PermisosPerfil_Perfil .dx-lookup-field').first().click();
    await seleccionarOpcion(page, PERFIL);
    await page.waitForTimeout(3000);

    await page
        .locator('#treeListOpcionesPermisosPerfil .dx-treelist-empty-space.dx-treelist-collapsed')
        .first()
        .click();

    await page.locator('#Consultar_Perfil_23 .dx-checkbox-icon').first().click();
    await page.locator('#Editar_Perfil_23101 .dx-checkbox-icon').first().click();
    await page.locator('#Crear_Perfil_23102 .dx-checkbox-icon').first().click();
    await page.locator('#Eliminar_Perfil_231023 .dx-checkbox-icon').first().click();
    await page.locator('#Anular_Perfil_23103 .dx-checkbox-icon').first().click();
    await page.locator('#Imprimir_Perfil_23104 .dx-checkbox-icon').first().click();
    await page.locator('#Gestion_Perfil_23105 .dx-checkbox-icon').first().click();
    await page.locator('#Servicios_Perfil_23106 .dx-checkbox-icon').first().click();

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

test.describe('Prueba Herramientas Permisos - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteAdminConfig.pagina);
    });

    test('Prueba Herramientas - Permisos x Perfil - Test HappgiLite', async ({ page }) => {
        await ejecutarPrueba(page, testHappgiLiteAdminConfig, ingresarAplicacion);
    });

    // fixture `Prueba Herramientas Permisos - MiHappgi`
    //     .page(miHappgiAdminConfig.pagina);

    // test('Prueba Herramientas - Permisos x Perfil - MiHappgi', async t => {
    //     await ejecutarPrueba(t, miHappgiAdminConfig, ingresarAplicacionMiHappgi);
    // });
});
