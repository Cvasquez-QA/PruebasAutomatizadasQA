import { Selector } from 'testcafe';
import {
    abrirHerramientas,
    cerrarSesion,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    seleccionarOpcion,
    cerrarPestana,
} from '../../../../../../Funciones/HelpersHappgi.js';
import { miHappgiAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Se busca por el código: la descripción depende de si la prueba de Perfiles alcanzó a editarla
const PERFIL = '0001 - ';

async function ejecutarPrueba(t, config, ingresar) {
    await ingresar(t, config);
        await abrirHerramientas(t, 'PERMISOS X PERFIL');
        await t
            .wait(3000)
            .click('#PermisosPerfil_Perfil .dx-lookup-field')
            ;
    await seleccionarOpcion(t, PERFIL);
    await t
            .wait(3000)
            .click(Selector('#treeListOpcionesPermisosPerfil .dx-treelist-empty-space.dx-treelist-collapsed'))
            .click('#Consultar_Perfil_23 .dx-checkbox-icon')
            .click('#Editar_Perfil_23101 .dx-checkbox-icon')
            .click('#Crear_Perfil_23102 .dx-checkbox-icon')
            .click('#Eliminar_Perfil_231023 .dx-checkbox-icon')
            .click('#Anular_Perfil_23103 .dx-checkbox-icon')
            .click('#Imprimir_Perfil_23104 .dx-checkbox-icon')
            .click('#Gestion_Perfil_23105 .dx-checkbox-icon')
            .click('#Servicios_Perfil_23106 .dx-checkbox-icon')
            .click(Selector('#BtnGuardarPermisosPerfil span').withText('Guardar'))
            .click(Selector('button').withText('Aceptar'))
        await cerrarPestana(t);
        await cerrarSesion(t);
}

fixture `Prueba Herramientas Permisos - Test Happgi`
    .page(testHappgiAdminConfig.pagina);

test('Prueba Herramientas - Permisos x Perfil - Test Happgi', async t => {
    await ejecutarPrueba(t, testHappgiAdminConfig, ingresarAplicacion);
});

// fixture `Prueba Herramientas Permisos - MiHappgi`
//     .page(miHappgiAdminConfig.pagina);

// test('Prueba Herramientas - Permisos x Perfil - MiHappgi', async t => {
//     await ejecutarPrueba(t, miHappgiAdminConfig, ingresarAplicacionMiHappgi);
// });
