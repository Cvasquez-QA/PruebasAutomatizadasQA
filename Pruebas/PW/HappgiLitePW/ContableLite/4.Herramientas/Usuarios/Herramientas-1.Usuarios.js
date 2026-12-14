import {
    test,
    expect,
    abrirHerramientas,
    cerrarSesion,
    eliminarRegistroSiExiste,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    seleccionarOpcion,
    cerrarPestana,
    eliminarRegistroDesdeGrid,
    escribir
} from '../../../../../../Funciones/HelpersHappgiPW.js';
import { miHappgiContableConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiLiteContableConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

const CODIGO_USUARIO = 'MiUsuarioQA';
const NOMBRE = 'NombreMiUsuarioQA';
const CORREO = 'MICORREO@gmail.COM';
const CORREO_SUFIJO_EDIT = '.co';
const VENDEDOR = '0 - GENERAL';
// La clave debe tener al menos 12 caracteres, una mayúscula, una minúscula y un número
const CLAVE = 'PruebaQa12345';

async function ejecutarPrueba(page, config, ingresar) {
    await ingresar(page, config);
    await abrirHerramientas(page, 'USUARIOS');
    await eliminarRegistroSiExiste(page, '#gridUsuarios', CODIGO_USUARIO);
    await page.waitForTimeout(2000);
    await page.locator('#gridUsuarios .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#StrIdUsuario'), CODIGO_USUARIO, {
        reemplazar: false
    });

    await escribir(page.locator('#Gestion_Usuario_Nombre'), NOMBRE, {
        reemplazar: false
    });

    await escribir(page.locator('#txtUsuarios_StrMail .dx-texteditor-input'), CORREO, {
        reemplazar: false
    });

    await page.locator('#txtUsuario_Activo .dx-checkbox-icon').first().click();
    await page.locator('#Usuarios_Vendedor .dx-lookup-field').first().click();
    await seleccionarOpcion(page, VENDEDOR);

    await escribir(page.locator('#txtUsuarios_StrClave_cursor_'), CLAVE, {
        reemplazar: false
    });

    await page
        .locator('#BtnGuardarUsuario div')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(3000);

    await cerrarPestana(page);
    await abrirHerramientas(page, 'USUARIOS');
    await page.locator('.dx-texteditor-input-container .dx-texteditor-input').first().click();

    await escribir(page.locator('#gridUsuarios .dx-texteditor-input'), CODIGO_USUARIO, {
        reemplazar: false
    });

    await page.waitForTimeout(3000);

    await expect(
        page
            .locator('#gridUsuarios td')
            .filter({
                hasText: CODIGO_USUARIO
            })
            .first()
    ).toBeAttached();

    await page.locator('#gridUsuarios [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1).click();

    await page.waitForTimeout(2000);
    await page.locator('#txtUsuarios_StrMail .dx-texteditor-input').first().click();

    await escribir(page.locator('#txtUsuarios_StrMail .dx-texteditor-input'), CORREO_SUFIJO_EDIT, {
        reemplazar: false
    });

    await page
        .locator('#BtnGuardarUsuario span')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);
    /*
await cerrarPestana(t);
await abrirHerramientas(t, 'USUARIOS');
await t
    .typeText('#gridUsuarios .dx-texteditor-input', CODIGO_USUARIO)
    .wait(3000);
await eliminarRegistroDesdeGrid(t, '#gridUsuarios');
    */
    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba Usuarios - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteContableConfig.pagina);
    });

    test('Prueba Usuarios - Test HappgiLite', async ({ page }) => {
        await ejecutarPrueba(page, testHappgiLiteContableConfig, ingresarAplicacion);
    });

    // fixture `Prueba Usuarios - MiHappgi`
    //     .page(miHappgiContableConfig.pagina);

    // test('Prueba Usuarios - MiHappgi', async t => {
    //     await ejecutarPrueba(t, miHappgiContableConfig, ingresarAplicacionMiHappgi);
    // });
});
