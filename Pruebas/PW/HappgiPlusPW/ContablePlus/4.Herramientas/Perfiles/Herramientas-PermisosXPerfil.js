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
import { testHappgiContableConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Contable (14-dic-2026): las opciones del árbol de permisos son 24 (Contabilidad) y 24201-24206 (Maestros); en
// Administrativo eran 23/231xx. Revisado en vivo con el perfil 0001. La lista de usuarios falla con
// "Método no encontrado ...ConsultaInactivos()" (hallazgo del ERP), así que Permisos x Usuario falla mientras siga.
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

    await page.locator('#Consultar_Perfil_24 .dx-checkbox-icon').first().click();
    await page.locator('#Editar_Perfil_24201 .dx-checkbox-icon').first().click();
    await page.locator('#Crear_Perfil_24202 .dx-checkbox-icon').first().click();
    await page.locator('#Eliminar_Perfil_24203 .dx-checkbox-icon').first().click();
    await page.locator('#Anular_Perfil_24204 .dx-checkbox-icon').first().click();
    await page.locator('#Imprimir_Perfil_24205 .dx-checkbox-icon').first().click();
    await page.locator('#Gestion_Perfil_24206 .dx-checkbox-icon').first().click();
    await page.locator('#Servicios_Perfil_24201 .dx-checkbox-icon').first().click();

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

test.describe('Prueba Herramientas Permisos - Test Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiContableConfig.pagina);
    });

    test('Prueba Herramientas - Permisos x Perfil - Test Happgi', async ({ page }) => {
        await ejecutarPrueba(page, testHappgiContableConfig, ingresarAplicacion);
    });

    // fixture `Prueba Herramientas Permisos - MiHappgi`
    //     .page(miHappgiContableConfig.pagina);

    // test('Prueba Herramientas - Permisos x Perfil - MiHappgi', async t => {
    //     await ejecutarPrueba(t, miHappgiContableConfig, ingresarAplicacionMiHappgi);
    // });
});
