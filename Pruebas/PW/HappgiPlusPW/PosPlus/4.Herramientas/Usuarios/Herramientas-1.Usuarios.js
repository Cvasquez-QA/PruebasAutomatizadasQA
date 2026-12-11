import {
    test,
    expect,
    abrirHerramientas,
    cerrarSesion,
    eliminarRegistroSiExiste,
    ingresarAplicacion,
    seleccionarOpcion,
    cerrarPestana,
    eliminarRegistroDesdeGrid,
    ingresarAplicacionMiHappgi,
    escribir
} from '../../../../../../Funciones/HelpersHappgiPW.js';
import { testHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

const CODIGO_USUARIO = 'MiUsuarioQA';
const NOMBRE = 'NombreMiUsuarioQA';
const CORREO = 'MICORREO@gmail.COM';
const CORREO_SUFIJO_EDIT = '.co';
const VENDEDOR = '0 - GENERAL';
const CLAVE = '123';

async function ejecutarPruebaUsuarios(page, config, ingresar) {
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
    //Se consulta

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
    //Se elimina 
    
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

test.describe('Prueba Usuarios - Test Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiPosConfig.pagina);
    });

    test('Prueba Usuarios - Test Happgi', async ({ page }) => {
        await ejecutarPruebaUsuarios(page, testHappgiPosConfig, ingresarAplicacion);
    });
});

test.describe('Prueba Usuarios - MiHappgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiPosConfig.pagina);
    });

    test('Prueba Usuarios - MiHappgi', async ({ page }) => {
        await ejecutarPruebaUsuarios(page, miHappgiPosConfig, ingresarAplicacionMiHappgi);
    });
});
