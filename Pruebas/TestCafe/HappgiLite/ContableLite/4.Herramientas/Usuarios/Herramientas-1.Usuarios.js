import { Selector } from 'testcafe';
import {
    abrirHerramientas,
    cerrarSesion,
    eliminarRegistroSiExiste,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    seleccionarOpcion,
    cerrarPestana,
    eliminarRegistroDesdeGrid,
} from '../../../../../../Funciones/HelpersHappgi.js';
import { miHappgiContableConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiLiteContableConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

const CODIGO_USUARIO = 'MiUsuarioQA';
const NOMBRE = 'NombreMiUsuarioQA';
const CORREO = 'MICORREO@gmail.COM';
const CORREO_SUFIJO_EDIT = '.co';
const VENDEDOR = '0 - GENERAL';
// La clave debe tener al menos 12 caracteres, una mayúscula, una minúscula y un número
const CLAVE = 'PruebaQa12345';

async function ejecutarPrueba(t, config, ingresar) {
    await ingresar(t, config);
        await abrirHerramientas(t, 'USUARIOS');
        await eliminarRegistroSiExiste(t, '#gridUsuarios', CODIGO_USUARIO);
        await t
            .wait(2000)
            .click('#gridUsuarios .dx-icon.dx-icon-add')
            .typeText('#StrIdUsuario', CODIGO_USUARIO)
            .typeText('#Gestion_Usuario_Nombre', NOMBRE)
            .typeText('#txtUsuarios_StrMail .dx-texteditor-input', CORREO)
            .click('#txtUsuario_Activo .dx-checkbox-icon')
            .click('#Usuarios_Vendedor .dx-lookup-field')
            ;
    await seleccionarOpcion(t, VENDEDOR);
    await t
            .typeText('#txtUsuarios_StrClave_cursor_', CLAVE)
            .click(Selector('#BtnGuardarUsuario div').withText('Guardar'))
            .wait(3000);
    
        await cerrarPestana(t);
        await abrirHerramientas(t, 'USUARIOS');
        await t
            .click(Selector('.dx-texteditor-input-container .dx-texteditor-input'))
            .typeText('#gridUsuarios .dx-texteditor-input', CODIGO_USUARIO)
            .wait(3000)
            .expect(Selector('#gridUsuarios td').withText(CODIGO_USUARIO).exists).ok()
            .click(Selector('#gridUsuarios [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1))
            .wait(2000)
            .click('#txtUsuarios_StrMail .dx-texteditor-input')
            .typeText('#txtUsuarios_StrMail .dx-texteditor-input', CORREO_SUFIJO_EDIT)
            .click(Selector('#BtnGuardarUsuario span').withText('Guardar'))
            .wait(2000);
            /*
        await cerrarPestana(t);
        await abrirHerramientas(t, 'USUARIOS');
        await t
            .typeText('#gridUsuarios .dx-texteditor-input', CODIGO_USUARIO)
            .wait(3000);
        await eliminarRegistroDesdeGrid(t, '#gridUsuarios');
            */
        await cerrarPestana(t);
        await cerrarSesion(t);
}

fixture `Prueba Usuarios - Test HappgiLite`
    .page(testHappgiLiteContableConfig.pagina);

test('Prueba Usuarios - Test HappgiLite', async t => {
    await ejecutarPrueba(t, testHappgiLiteContableConfig, ingresarAplicacion);
});

// fixture `Prueba Usuarios - MiHappgi`
//     .page(miHappgiContableConfig.pagina);

// test('Prueba Usuarios - MiHappgi', async t => {
//     await ejecutarPrueba(t, miHappgiContableConfig, ingresarAplicacionMiHappgi);
// });
