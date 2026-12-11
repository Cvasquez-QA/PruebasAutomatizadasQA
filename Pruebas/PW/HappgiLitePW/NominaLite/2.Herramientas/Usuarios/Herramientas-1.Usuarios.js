import { miHappgiNominaConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiLiteNominaConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import {
    test,
    expect,
    abrirHerramientas,
    cerrarPestana,
    cerrarSesion,
    eliminarRegistroDesdeGrid,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    seleccionarOpcion,
    escribir,
    existe
} from '../../../../../../Funciones/HelpersHappgiPW.js';

const USUARIO_CODIGO = 'MiUsuarioQA';
const USUARIO_NOMBRE = 'NombreMiUsuarioQA';
const USUARIO_CORREO = 'MICORREO@gmail.COM';
const USUARIO_CLAVE = '123';
const VENDEDOR_GENERAL = '0 - GENERAL';

async function ejecutarPrueba(page, config, ingresar) {
    await ingresar(page, config);
    await abrirHerramientas(page, 'USUARIOS');
    await page.waitForTimeout(3000);

    await escribir(page.locator('#gridUsuarios .dx-texteditor-input'), USUARIO_CODIGO, {
        reemplazar: false
    });

    await page.waitForTimeout(3000);
    const existeUsuario = await existe(
        page.locator('#gridUsuarios td').filter({
            hasText: USUARIO_CODIGO
        })
    );
    if (existeUsuario) {
        await eliminarRegistroDesdeGrid(page, '#gridUsuarios');
    }
    await page.waitForTimeout(2000);
    await page.locator('#gridUsuarios .dx-icon.dx-icon-add').first().click();

    await escribir(page.locator('#StrIdUsuario'), USUARIO_CODIGO, {
        reemplazar: false
    });

    await escribir(page.locator('#Gestion_Usuario_Nombre'), USUARIO_NOMBRE, {
        reemplazar: false
    });

    await escribir(page.locator('#txtUsuarios_StrMail .dx-texteditor-input'), USUARIO_CORREO, {
        reemplazar: false
    });

    await page.locator('#txtUsuario_Activo .dx-checkbox-icon').first().click();
    await page.locator('#Usuarios_Vendedor .dx-lookup-field').first().click();
    await seleccionarOpcion(page, VENDEDOR_GENERAL);

    await escribir(page.locator('#txtUsuarios_StrClave_cursor_'), USUARIO_CLAVE, {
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
    await page.waitForTimeout(3000);
    await page.locator('.dx-texteditor-input-container .dx-texteditor-input').first().click();

    await escribir(page.locator('#gridUsuarios .dx-texteditor-input'), USUARIO_CODIGO, {
        reemplazar: false
    });

    await page.waitForTimeout(3000);

    await expect(
        page
            .locator('#gridUsuarios td')
            .filter({
                hasText: USUARIO_CODIGO
            })
            .first()
    ).toBeAttached();

    await page.locator('#gridUsuarios [class^="dx-button-mode-contained dx-link dx-link-edit dx-i"]').nth(1).click();

    await page.waitForTimeout(2000);
    await page.locator('#txtUsuarios_StrMail .dx-texteditor-input').first().click();

    await escribir(page.locator('#txtUsuarios_StrMail .dx-texteditor-input'), '.co', {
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
    await cerrarPestana(page);
    /*
    //Se elimina
    await abrirHerramientas(t, 'USUARIOS');
    await t
    .wait(3000)
    .typeText('#gridUsuarios .dx-texteditor-input', 'MiUsuarioQA')
    .wait(3000);
await eliminarRegistroDesdeGrid(t, '#gridUsuarios');
    */
    await cerrarSesion(page);
}

test.describe('Usuarios Happgi Nómina - Mi Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiNominaConfig.pagina);
    });

    test('Mi Happgi - Prueba Usuario CRUD', async ({ page }) => {
        await ejecutarPrueba(page, miHappgiNominaConfig, ingresarAplicacionMiHappgi);
    });
});

test.describe('Usuarios Happgi Nómina - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteNominaConfig.pagina);
    });

    test('Test HappgiLite - Prueba Usuario CRUD', async ({ page }) => {
        await ejecutarPrueba(page, testHappgiLiteNominaConfig, ingresarAplicacion);
    });
});
