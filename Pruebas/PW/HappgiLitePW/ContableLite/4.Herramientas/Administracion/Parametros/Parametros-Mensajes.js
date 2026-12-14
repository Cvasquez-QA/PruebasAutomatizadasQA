import {
    test,
    expect,
    cerrarPestana,
    cerrarSesion,
    ingresarAplicacion,
    abrirHerramientas,
    ingresarAplicacionMiHappgi,
    escribir
} from '../../../../../../../Funciones/HelpersHappgiPW.js';
import { testHappgiLiteContableConfig } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { miHappgiContableConfig } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js';

async function ejecutarPruebaParMetrosMensajes(page, config, ingresar) {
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

    await page
        .locator('div')
        .filter({
            hasText: 'Administrativo'
        })
        .nth(24)
        .click();

    await escribir(page.locator('#ParametrosGeneralesCorreos .dx-texteditor-input').nth(6), 'CorreoRemitente', {
        reemplazar: false
    });

    await escribir(page.locator('#ParametrosGeneralesCorreos .dx-texteditor-input').nth(7), 'NombreRemitente', {
        reemplazar: false
    });

    await escribir(page.locator('#ParametrosGeneralesCorreos .dx-texteditor-input').nth(8), '123', {
        reemplazar: false
    });

    await escribir(page.locator('#ParametrosGeneralesCorreos .dx-texteditor-input').nth(9), 'mail', {
        reemplazar: false
    });

    await page.locator('#ParametrosGeneralesCorreos .dx-link.dx-link-save.dx-icon-save.dx-link-icon').first().click();

    await page.waitForTimeout(2000);
    await page.locator('#ParametrosGeneralesCorreos .dx-dropdowneditor-icon').first().click();

    await page
        .locator('div')
        .filter({
            hasText: 'Administrativo'
        })
        .nth(27)
        .click();

    await page.locator('#ParametrosGeneralesCorreos .dx-link.dx-link-edit.dx-icon-edit.dx-link-icon').first().click();

    await page.locator('#ParametrosGeneralesCorreos .dx-texteditor-input').nth(6).click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#ParametrosGeneralesCorreos .dx-texteditor-input').nth(6), 'NuevoCorreoRemitente', {
        reemplazar: false
    });

    await page.locator('#ParametrosGeneralesCorreos .dx-texteditor-input').nth(7).click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#ParametrosGeneralesCorreos .dx-texteditor-input').nth(7), 'NuevoNombreRemitente', {
        reemplazar: false
    });

    await page.locator('#ParametrosGeneralesCorreos .dx-texteditor-input').nth(8).click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#ParametrosGeneralesCorreos .dx-texteditor-input').nth(8), 'NuevaCuenta', {
        reemplazar: false
    });

    await page.locator('#ParametrosGeneralesCorreos .dx-texteditor-input').nth(9).click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(page.locator('#ParametrosGeneralesCorreos .dx-texteditor-input').nth(9), 'NuevoEmailccco', {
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

test.describe('Prueba - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteContableConfig.pagina);
    });

    test('Prueba Parámetros - Mensajes - Test HappgiLite', async ({ page }) => {
        await ejecutarPruebaParMetrosMensajes(page, testHappgiLiteContableConfig, ingresarAplicacion);
    });
});

test.describe('Prueba - MiHappgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiContableConfig.pagina);
    });

    test('Prueba Parámetros - Mensajes - MiHappgi', async ({ page }) => {
        await ejecutarPruebaParMetrosMensajes(page, miHappgiContableConfig, ingresarAplicacionMiHappgi);
    });
});
