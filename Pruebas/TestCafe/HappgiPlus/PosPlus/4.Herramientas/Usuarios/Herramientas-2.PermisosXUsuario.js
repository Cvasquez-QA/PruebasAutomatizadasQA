import { Selector } from 'testcafe';
import { cerrarPestana, cerrarSesion, ingresarAplicacion, abrirHerramientas, ingresarAplicacionMiHappgi } from '../../../../../../Funciones/HelpersHappgi.js';
import { testHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

async function ejecutarPruebaCrearPermisosXUsuario(t, config, ingresar) {
    await ingresar(t, config);
        await abrirHerramientas(t, 'PERMISOS X USUARIO');
        await t
        .wait(2000)
        .click('#txt_lista_UsuariosPermisos_Usuario .dx-lookup-field')
        .pressKey('m')
        .pressKey('i')
        .wait(2000)
        //.click(Selector('.dx-texteditor-input-container').nth(12).find('.dx-texteditor-input'))
        //.typeText((Selector('.dx-texteditor-input-container').nth(12).find('.dx-texteditor-input')),'miusuario')
        .click(Selector('div').withText('MiUsuarioQA - NombreMiUsuarioQA').nth(9))
        .click(Selector('#treeListOpcionesPermisos .dx-treelist-empty-space.dx-treelist-collapsed'))
        .click('#Consultar_23 .dx-checkbox-icon')
        .click('#Editar_23101 .dx-checkbox-icon')
        .click('#Crear_23102 .dx-checkbox-icon')
        .click('#Eliminar_231023 .dx-checkbox-icon')
        .click('#Anular_23103 .dx-checkbox-icon')
        .click('#Imprimir_23104 .dx-checkbox-icon')
        .click('#Gestion_23105 .dx-checkbox-icon')
        .click('#Servicios_23106 .dx-checkbox-icon')
        .wait(2000)
        //adicionales
        .click('#tabs_UsuariosPermisos_extras')    
        .click('#grid_opc_extras_usuario .dx-icon.dx-icon-edit-button-addrow')
        .click(Selector('#grid_opc_extras_usuario .dx-dropdowneditor-icon').nth(10))
        .click(Selector('div').withText('FACTURA DE VENTA ELECTRÓNICA').nth(9))
        .click('#grid_opc_extras_usuario .dx-checkbox-icon')
        .click(Selector('#grid_opc_extras_usuario .dx-checkbox-icon').nth(1))
        .click(Selector('#grid_opc_extras_usuario .dx-checkbox-icon').nth(2))
        .click(Selector('#grid_opc_extras_usuario .dx-checkbox-icon').nth(3))
        .click(Selector('#grid_opc_extras_usuario .dx-checkbox-icon').nth(4))
        .click(Selector('#grid_opc_extras_usuario .dx-checkbox-icon').nth(5))
        .click(Selector('#grid_opc_extras_usuario .dx-checkbox-icon').nth(6))
        .click(Selector('#grid_opc_extras_usuario .dx-checkbox-icon').nth(7))
        .click(Selector('#grid_opc_extras_usuario .dx-dropdowneditor-icon').nth(11))
        .click(Selector('div').withText('General').nth(36))
        .click('#grid_opc_extras_usuario .dx-link.dx-link-save.dx-icon-save.dx-link-icon')
        .wait(2000)
        .click(Selector('#BtnGuardarPermisosUsuario span').withText('Guardar'))
        .click(Selector('button').withText('Aceptar'))
    await cerrarPestana(t);
    await abrirHerramientas(t, 'PERMISOS X USUARIO');
    await t
        .click('#txt_lista_UsuariosPermisos_Usuario .dx-lookup-field')
        .pressKey('m')
        .pressKey('i')
        .wait(2000)
        .click(Selector('div').withText('MiUsuarioQA - NombreMiUsuarioQA').nth(9))
        .click('#tabs_UsuariosPermisos_extras')
        .click('#tabs_UsuariosPermisos_content_extras .nav.nav-tabs')
        .pressKey('enter')
        .click('#grid_opc_extras_usuario .dx-link.dx-link-edit.dx-icon-edit.dx-link-icon')
        .click('#grid_opc_extras_usuario .dx-checkbox-icon')
        .click(Selector('#grid_opc_extras_usuario .dx-checkbox-icon').nth(1))
        .click(Selector('#grid_opc_extras_usuario .dx-checkbox-icon').nth(2))
        .click(Selector('#grid_opc_extras_usuario .dx-checkbox-icon').nth(3))
        .click(Selector('#grid_opc_extras_usuario .dx-checkbox-icon').nth(4))
        .click(Selector('#grid_opc_extras_usuario .dx-checkbox-icon').nth(5))
        .click(Selector('#grid_opc_extras_usuario .dx-checkbox-icon').nth(6))
        .click(Selector('#grid_opc_extras_usuario .dx-checkbox-icon').nth(7))
        .click('#grid_opc_extras_usuario .dx-link.dx-link-save.dx-icon-save.dx-link-icon')
        .click(Selector('#BtnGuardarPermisosUsuario span').withText('Guardar'))
        .click(Selector('button').withText('Aceptar'))
    await cerrarPestana(t);
    await abrirHerramientas(t, 'PERMISOS X USUARIO');
    await t
        .click('#txt_lista_UsuariosPermisos_Usuario .dx-lookup-field')
        .pressKey('m')
        .pressKey('i')
        .wait(2000)
        .click(Selector('div').withText('MiUsuarioQA - NombreMiUsuarioQA').nth(9))
        .click('#tabs_UsuariosPermisos_extras')
        .click('#tabs_UsuariosPermisos_content_extras .nav.nav-tabs')
        .pressKey('enter')
        .click('#grid_opc_extras_usuario .dx-link.dx-link-delete.dx-icon-trash.dx-link-icon')
        .click(Selector('span').withText('Sí'))
        .click(Selector('#BtnGuardarPermisosUsuario span').withText('Guardar'))
        .click(Selector('button').withText('Aceptar'))
        .wait(3000);
    await cerrarPestana(t);
    await cerrarSesion(t);

}

fixture `Prueba - Test Happgi`
    .page(testHappgiPosConfig.pagina);

test('Prueba crear permisos x usuario - Test Happgi', async t => {
    await ejecutarPruebaCrearPermisosXUsuario(t, testHappgiPosConfig, ingresarAplicacion);
});

fixture `Prueba - MiHappgi`
    .page(miHappgiPosConfig.pagina);

test('Prueba crear permisos x usuario - MiHappgi', async t => {
    await ejecutarPruebaCrearPermisosXUsuario(t, miHappgiPosConfig, ingresarAplicacionMiHappgi);
});
