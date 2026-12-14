import { Selector } from 'testcafe';
import {
    abrirHerramientas,
    cerrarSesion,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    seleccionarOpcion,
    cerrarPestana,
} from '../../../../../../Funciones/HelpersHappgi.js';
import { miHappgiContableConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiLiteContableConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Contable (14-dic-2026): las opciones del árbol de permisos son 24 (Contabilidad) y 24201-24206 (Maestros); en
// Administrativo eran 23/231xx. La lista de usuarios falla con "Método no encontrado ...ConsultaInactivos()"
// (hallazgo del ERP), así que esta prueba falla mientras siga ese error.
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
            .click('#Consultar_24 .dx-checkbox-icon')
            .click('#Editar_24201 .dx-checkbox-icon')
            .click('#Crear_24202 .dx-checkbox-icon')
            .click('#Eliminar_24203 .dx-checkbox-icon')
            .click('#Anular_24204 .dx-checkbox-icon')
            .click('#Imprimir_24205 .dx-checkbox-icon')
            .click('#Gestion_24206 .dx-checkbox-icon')
            .click('#Servicios_24201 .dx-checkbox-icon')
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
    .page(testHappgiLiteContableConfig.pagina);

test('Prueba crear permisos x usuario - Test HappgiLite', async t => {
    await ejecutarPrueba(t, testHappgiLiteContableConfig, ingresarAplicacion);
});

// fixture `Prueba Permisos x Usuario - MiHappgi`
//     .page(miHappgiContableConfig.pagina);

// test('Prueba crear permisos x usuario - MiHappgi', async t => {
//     await ejecutarPrueba(t, miHappgiContableConfig, ingresarAplicacionMiHappgi);
// });
