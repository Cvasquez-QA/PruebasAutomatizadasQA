import {
    test,
    expect,
    abrirHerramientas,
    cerrarSesion,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    seleccionarOpcion,
    cerrarPestana,
    escribir
} from '../../../../../../../Funciones/HelpersHappgiPW.js';
import { miHappgiAdminConfig } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiLiteAdminConfig } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js';

const TIPO_CORREO = 'Administrativo';
const CORREO_REMITENTE = 'CorreoRemitente';
const NOMBRE_REMITENTE = 'NombreRemitente';
const CUENTA = '123';
const EMAIL = 'mail';
const CORREO_REMITENTE_EDIT = 'NuevoCorreoRemitente';
const NOMBRE_REMITENTE_EDIT = 'NuevoNombreRemitente';
const CUENTA_EDIT = 'NuevaCuenta';
const EMAIL_EDIT = 'NuevoEmailccco';

async function ejecutarPrueba(page, config, ingresar) {
    await ingresar(page, config);
    await abrirHerramientas(page, 'PARÁMETROS');
    await page.waitForTimeout(3000);
    await page.locator('#tabs_parametros_Mensajes').first().click();

    await page
        .locator('#BtnEditar span')
        .filter({
            hasText: 'Editar'
        })
        .first()
        .click();

    await page.locator('#ParametrosGeneralesCorreos .dx-icon.dx-icon-edit-button-addrow').first().click();
    await page.locator('#ParametrosGeneralesCorreos .dx-dropdowneditor-icon').nth(1).click();
    await page.waitForTimeout(2000);
    await seleccionarOpcion(page, TIPO_CORREO);

    await escribir(page.locator('#ParametrosGeneralesCorreos .dx-texteditor-input').nth(6), CORREO_REMITENTE, {
        reemplazar: false
    });

    await escribir(page.locator('#ParametrosGeneralesCorreos .dx-texteditor-input').nth(7), NOMBRE_REMITENTE, {
        reemplazar: false
    });

    await escribir(page.locator('#ParametrosGeneralesCorreos .dx-texteditor-input').nth(8), CUENTA, {
        reemplazar: false
    });

    await escribir(page.locator('#ParametrosGeneralesCorreos .dx-texteditor-input').nth(9), EMAIL, {
        reemplazar: false
    });

    await page.locator('#ParametrosGeneralesCorreos .dx-link.dx-link-save.dx-icon-save.dx-link-icon').first().click();

    await page.waitForTimeout(2000);
    await page.locator('#ParametrosGeneralesCorreos .dx-dropdowneditor-icon').first().click();
    await seleccionarOpcion(page, TIPO_CORREO);

    await page.locator('#ParametrosGeneralesCorreos .dx-link.dx-link-edit.dx-icon-edit.dx-link-icon').first().click();

    await page.locator('#ParametrosGeneralesCorreos .dx-texteditor-input').nth(6).click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#ParametrosGeneralesCorreos .dx-texteditor-input').nth(6), CORREO_REMITENTE_EDIT, {
        reemplazar: false
    });

    await page.locator('#ParametrosGeneralesCorreos .dx-texteditor-input').nth(7).click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#ParametrosGeneralesCorreos .dx-texteditor-input').nth(7), NOMBRE_REMITENTE_EDIT, {
        reemplazar: false
    });

    await page.locator('#ParametrosGeneralesCorreos .dx-texteditor-input').nth(8).click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#ParametrosGeneralesCorreos .dx-texteditor-input').nth(8), CUENTA_EDIT, {
        reemplazar: false
    });

    await page.locator('#ParametrosGeneralesCorreos .dx-texteditor-input').nth(9).click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#ParametrosGeneralesCorreos .dx-texteditor-input').nth(9), EMAIL_EDIT, {
        reemplazar: false
    });

    await page.locator('#ParametrosGeneralesCorreos .dx-link.dx-link-save.dx-icon-save.dx-link-icon').first().click();

    await page.waitForTimeout(2000);

    await page
        .locator('#ParametrosGeneralesCorreos .dx-link.dx-link-delete.dx-icon-trash.dx-link-icon')
        .first()
        .click();

    await page
        .locator('div')
        .filter({
            hasText: 'Sí'
        })
        .nth(9)
        .click();

    await cerrarPestana(page);
    await cerrarSesion(page);
}

test.describe('Prueba Parámetros - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteAdminConfig.pagina);
    });

    test('Prueba Parámetros - Mensajes - Test HappgiLite', async ({ page }) => {
        await ejecutarPrueba(page, testHappgiLiteAdminConfig, ingresarAplicacion);
    });

    // fixture `Prueba Parámetros - MiHappgi`
    //     .page(miHappgiAdminConfig.pagina);

    // test('Prueba Parámetros - Mensajes - MiHappgi', async t => {
    //     await ejecutarPrueba(t, miHappgiAdminConfig, ingresarAplicacionMiHappgi);
    // });
});
