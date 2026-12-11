import { Selector } from 'testcafe';
import { cerrarPestana, cerrarSesion, ingresarAplicacion, abrirHerramientas, ingresarAplicacionMiHappgi } from '../../../../../../Funciones/HelpersHappgi.js';
import { testHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

async function ejecutarPruebaHerramientasUsuariosXPerfil(t, config, ingresar) {
    await ingresar(t, config);
    await abrirHerramientas(t, 'USUARIOS X PERFIL');
    await t
        .click('#txtUsuariosPerfil_Perfil .dx-lookup-field')
        .click(Selector('div').withText('0001 - MiNuevaDescPerfilQA2').nth(9))
        .click('#gridUsuariosPerfil .dx-icon.dx-icon-edit-button-addrow')
        //.click(Selector('#gridUsuariosPerfil .dx-texteditor-input').nth(2))
        .click(Selector('#gridUsuariosPerfil .dx-dropdowneditor-icon').nth(2))
        .wait(6000)
        .click(Selector('.dx-item.dx-list-item').find('div').withText('H11'))
        .click('#gridUsuariosPerfil .dx-link.dx-link-save.dx-icon-save.dx-link-icon')
        .wait(3000)
        .click(Selector('button').withText('Aceptar'))
        .wait(3000)
    await cerrarPestana(t);
    await abrirHerramientas(t, 'USUARIOS X PERFIL');
    await t
        .click('#txtUsuariosPerfil_Perfil .dx-lookup-field')
        .click(Selector('div').withText('0001 - MiNuevaDescPerfilQA2').nth(9))
        .click('#gridUsuariosPerfil .dx-texteditor-input')
        .wait(9000)
        .click(Selector('[data-bind="dxControlsDescendantBindings: true"] div').withText('H11 - H11').nth(8))
        .wait(9000)
        .click('#gridUsuariosPerfil .dx-link.dx-link-edit.dx-icon-edit.dx-link-icon')
        .click('#gridUsuariosPerfil .dx-checkbox-icon')
        .click('#gridUsuariosPerfil .dx-link.dx-link-save.dx-icon-save.dx-link-icon')
        .click(Selector('button').withText('Aceptar'))
        .wait(9000)
    await cerrarPestana(t);
    await abrirHerramientas(t, 'USUARIOS X PERFIL');
    await t
        .click('#txtUsuariosPerfil_Perfil .dx-lookup-field')
        .click(Selector('div').withText('0001 - MiNuevaDescPerfilQA2').nth(9))
        .click('#gridUsuariosPerfil .dx-texteditor-input')
        .wait(3000)
        .click(Selector('[data-bind="dxControlsDescendantBindings: true"] div').withText('H11 - H11').nth(8))
        .wait(3000)
        .click('#gridUsuariosPerfil .dx-link.dx-link-delete.dx-icon-trash.dx-link-icon')
        .click(Selector('span').withText('Sí'))
        .click(Selector('button').withText('Aceptar'));
    await cerrarPestana(t);
    await cerrarSesion(t);

}
async function ejecutarPruebaPermisosDesdePestaA(t, config, ingresar) {
    await ingresar(t, config);
        await abrirHerramientas(t, 'USUARIOS X PERFIL');
        await t
        .click(Selector('#txtUsuariosPerfil_Perfil_Usuario .dx-radiobutton-icon').nth(1))
        .click('#txtUsuariosPerfil_Usuario .dx-lookup-field')
        .typeText(Selector('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input'),'h11')
        .wait(200)
        //.typeText('#dx-3518c198-da9e-c5ad-5bbe-8b0b6875c5a8 .dx-texteditor-input', 'h11')
        .click(Selector('div').withText('H11 - H11').nth(9))
        var existePerfil = Selector('[data-bind="dxControlsDescendantBindings: true"] div').withText('0001 - MiNuevaDescPerfilQA2').nth(8).exists;
        if(!existePerfil){
            await t
            .click('#gridUsuariosPerfil .dx-icon.dx-icon-edit-button-addrow')
            .click(Selector('#gridUsuariosPerfil .dx-texteditor-input').nth(2))
            .click(Selector('div').withText('0001 - MiNuevaDescPerfilQA2').nth(9))
            .click('#gridUsuariosPerfil .dx-link.dx-link-save.dx-icon-save.dx-link-icon')
            .click(Selector('button').withText('Aceptar'))
            .wait(2000)
    await cerrarPestana(t);
    await abrirHerramientas(t, 'USUARIOS X PERFIL');
    await t
            .click(Selector('#txtUsuariosPerfil_Perfil_Usuario .dx-radio-value-container').nth(1))
            .click('#txtUsuariosPerfil_Usuario .dx-lookup-field')
            .wait(2000)
            .click(Selector('div').withText('H11 - H11').nth(9))
            .wait(2000)
            .click('#gridUsuariosPerfil .dx-texteditor-input')
            .click(Selector('div').withText('0001 - MiNuevaDescPerfilQA2').nth(27))
             .click('#gridUsuariosPerfil .dx-link.dx-link-delete.dx-icon-trash.dx-link-icon')
             .click(Selector('div').withText('Sí').nth(9))
             .click(Selector('button').withText('Aceptar'))
        }
        await t.wait(3000);
    await cerrarPestana(t);
    await cerrarSesion(t);

}

fixture `Prueba - Test Happgi`
    .page(testHappgiPosConfig.pagina);

test('Prueba Herramientas - Usuarios x Perfil - Test Happgi', async t => {
    await ejecutarPruebaHerramientasUsuariosXPerfil(t, testHappgiPosConfig, ingresarAplicacion);
});

test('Prueba Permisos desde pestaña Usuario - Test Happgi', async t => {
    await ejecutarPruebaPermisosDesdePestaA(t, testHappgiPosConfig, ingresarAplicacion);
});

fixture `Prueba - MiHappgi`
    .page(miHappgiPosConfig.pagina);

test('Prueba Herramientas - Usuarios x Perfil - MiHappgi', async t => {
    await ejecutarPruebaHerramientasUsuariosXPerfil(t, miHappgiPosConfig, ingresarAplicacionMiHappgi);
});

test('Prueba Permisos desde pestaña Usuario - MiHappgi', async t => {
    await ejecutarPruebaPermisosDesdePestaA(t, miHappgiPosConfig, ingresarAplicacionMiHappgi);
});
