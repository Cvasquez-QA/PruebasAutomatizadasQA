import { Selector } from 'testcafe';
import { cerrarPestana, cerrarSesion, ingresarAplicacion, abrirHerramientas, ingresarAplicacionMiHappgi } from '../../../../../../Funciones/HelpersHappgi.js';
import { testHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

async function ejecutarPruebaHerramientasPermisosXPerfil(t, config, ingresar) {
    await ingresar(t, config);
        await abrirHerramientas(t, 'PERMISOS X PERFIL');
        await t
        .wait(3000)
        .click('#PermisosPerfil_Perfil .dx-lookup-field')
        .click(Selector('div').withText('0001 - MiNuevaDescPerfilQA2').nth(9))
        .wait(3000)
        //
        .click(Selector('#treeListOpcionesPermisosPerfil .dx-treelist-empty-space.dx-treelist-collapsed'))
        //.click(Selector('#treeListOpcionesPermisosPerfil div div').nth(16).find('div div div div table tbody tr td div div span'))
        .click('#Consultar_23 .dx-checkbox-icon')
        .click('#Editar_23101 .dx-checkbox-icon')
        .click('#Crear_23102 .dx-checkbox-icon')
        .click('#Eliminar_231023 .dx-checkbox-icon')
        .click('#Anular_23103 .dx-checkbox-icon')
        .click('#Imprimir_23104 .dx-checkbox-icon')
        .click('#Gestion_23105 .dx-checkbox-icon')
        .click('#Servicios_23106 .dx-checkbox-icon')
        //.click('#Servicios_23500 .dx-checkbox-icon')
        .click(Selector('#BtnGuardarPermisosPerfil span').withText('Guardar'))
        .click(Selector('button').withText('Aceptar'));
    await cerrarPestana(t);
    await cerrarSesion(t);

}

fixture `Prueba - Test Happgi`
    .page(testHappgiPosConfig.pagina);

test('Prueba Herramientas - Permisos x Perfil - Test Happgi', async t => {
    await ejecutarPruebaHerramientasPermisosXPerfil(t, testHappgiPosConfig, ingresarAplicacion);
});

fixture `Prueba - MiHappgi`
    .page(miHappgiPosConfig.pagina);

test('Prueba Herramientas - Permisos x Perfil - MiHappgi', async t => {
    await ejecutarPruebaHerramientasPermisosXPerfil(t, miHappgiPosConfig, ingresarAplicacionMiHappgi);
});
