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
import { testHappgiLiteAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

const USUARIO_TEXTO = 'MiUsuarioQA - NombreMiUsuarioQA';
const TRANSACCION = 'FACTURA DE VENTA ELECTRÓNICA';
const GENERAL = 'General';

async function ejecutarPrueba(t, config, ingresar) {
    await ingresar(t, config);
        await abrirHerramientas(t, 'PERMISOS X USUARIO');
        await t
            .wait(2000)
            .click('#UsuariosPermisos_Usuario .dx-lookup-field')
            .pressKey('m')
            .pressKey('i')
            .wait(2000)
            ;
    await seleccionarOpcion(t, USUARIO_TEXTO);
    await t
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
            .click('#tabs_UsuariosPermisos_extras')
            .click('#grid_opc_extras_usuario .dx-icon.dx-icon-edit-button-addrow')
            .click(Selector('#grid_opc_extras_usuario .dx-dropdowneditor-icon').nth(10))
            ;
    await seleccionarOpcion(t, TRANSACCION);
    await t
            .click('#grid_opc_extras_usuario .dx-checkbox-icon')
            .click(Selector('#grid_opc_extras_usuario .dx-checkbox-icon').nth(1))
            .click(Selector('#grid_opc_extras_usuario .dx-checkbox-icon').nth(2))
            .click(Selector('#grid_opc_extras_usuario .dx-checkbox-icon').nth(3))
            .click(Selector('#grid_opc_extras_usuario .dx-checkbox-icon').nth(4))
            .click(Selector('#grid_opc_extras_usuario .dx-checkbox-icon').nth(5))
            .click(Selector('#grid_opc_extras_usuario .dx-checkbox-icon').nth(6))
            .click(Selector('#grid_opc_extras_usuario .dx-checkbox-icon').nth(7))
            .click(Selector('#grid_opc_extras_usuario .dx-dropdowneditor-icon').nth(11))
            ;
    await seleccionarOpcion(t, GENERAL);
    await t
            .click('#grid_opc_extras_usuario .dx-link.dx-link-save.dx-icon-save.dx-link-icon')
            .wait(2000)
            .click(Selector('#BtnGuardarPermisosUsuario span').withText('Guardar'))
            .click(Selector('button').withText('Aceptar'));
    
        await cerrarPestana(t);
        await abrirHerramientas(t, 'PERMISOS X USUARIO');
        await t
            .click('#UsuariosPermisos_Usuario .dx-lookup-field')
            .pressKey('m')
            .pressKey('i')
            .wait(2000)
            ;
    await seleccionarOpcion(t, USUARIO_TEXTO);
    await t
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
            .click(Selector('button').withText('Aceptar'));
    
        await cerrarPestana(t);
        await abrirHerramientas(t, 'PERMISOS X USUARIO');
        await t
            .click('#UsuariosPermisos_Usuario .dx-lookup-field')
            .pressKey('m')
            .pressKey('i')
            .wait(2000)
            ;
    await seleccionarOpcion(t, USUARIO_TEXTO);
    await t
            .click('#tabs_UsuariosPermisos_extras')
            .click('#tabs_UsuariosPermisos_content_extras .nav.nav-tabs')
            .pressKey('enter')
            .click('#grid_opc_extras_usuario .dx-link.dx-link-delete.dx-icon-trash.dx-link-icon')
            .click(Selector('span').withText('Sí'))
            .click(Selector('#BtnGuardarPermisosUsuario span').withText('Guardar'))
            .click(Selector('button').withText('Aceptar'))
            .wait(3000)
        await cerrarPestana(t);
        await cerrarSesion(t);
}

fixture `Prueba Permisos x Usuario - Test HappgiLite`
    .page(testHappgiLiteAdminConfig.pagina);

test('Prueba crear permisos x usuario - Test HappgiLite', async t => {
    await ejecutarPrueba(t, testHappgiLiteAdminConfig, ingresarAplicacion);
});

// fixture `Prueba Permisos x Usuario - MiHappgi`
//     .page(miHappgiAdminConfig.pagina);

// test('Prueba crear permisos x usuario - MiHappgi', async t => {
//     await ejecutarPrueba(t, miHappgiAdminConfig, ingresarAplicacionMiHappgi);
// });
