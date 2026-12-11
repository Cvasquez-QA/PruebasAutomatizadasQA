import { miHappgiNominaConfig } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiLiteNominaConfig } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import {
    test,
    expect,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi,
    cerrarSesion,
    seleccionarOpcion,
    escribir,
    salirIframe
} from '../../../../../../../Funciones/HelpersHappgiPW.js';
import { ingresarParametros, editarParametros } from '../HelpersNomina.js';

const TIPO_APLICACION = 'Administrativo';
const DATOS_CORREO_INICIALES = {
    remitente: 'CorreoRemitente',
    nombre: 'NombreRemitente',
    cuenta: '123',
    copiaOculta: 'mail'
};
const DATOS_CORREO_EDITADOS = {
    remitente: 'NuevoCorreoRemitente',
    nombre: 'NuevoNombreRemitente',
    cuenta: 'NuevaCuenta',
    copiaOculta: 'NuevoEmailccco'
};
const ejecutarCrudMensajes = async (page, config, ingresar) => {
    await ingresar(page, config);
    await ingresarParametros(page, '#tabs_parametros_Mensajes');
    await editarParametros(page);

    await page.locator('#ParametrosGeneralesCorreos .dx-icon.dx-icon-edit-button-addrow').first().click();
    await page.locator('#ParametrosGeneralesCorreos .dx-dropdowneditor-icon').nth(1).click();
    await seleccionarOpcion(page, TIPO_APLICACION);

    await escribir(
        page.locator('#ParametrosGeneralesCorreos .dx-texteditor-input').nth(6),
        DATOS_CORREO_INICIALES.remitente,
        {
            reemplazar: false
        }
    );

    await escribir(
        page.locator('#ParametrosGeneralesCorreos .dx-texteditor-input').nth(7),
        DATOS_CORREO_INICIALES.nombre,
        {
            reemplazar: false
        }
    );

    await escribir(
        page.locator('#ParametrosGeneralesCorreos .dx-texteditor-input').nth(8),
        DATOS_CORREO_INICIALES.cuenta,
        {
            reemplazar: false
        }
    );

    await escribir(
        page.locator('#ParametrosGeneralesCorreos .dx-texteditor-input').nth(9),
        DATOS_CORREO_INICIALES.copiaOculta,
        {
            reemplazar: false
        }
    );

    await page.locator('#ParametrosGeneralesCorreos .dx-link.dx-link-save.dx-icon-save.dx-link-icon').first().click();

    await page.waitForTimeout(2000);
    await page.locator('#ParametrosGeneralesCorreos .dx-dropdowneditor-icon').first().click();
    await seleccionarOpcion(page, TIPO_APLICACION);

    await expect(
        page
            .locator('#ParametrosGeneralesCorreos td')
            .filter({
                hasText: DATOS_CORREO_INICIALES.remitente
            })
            .first(),
        'No se creó el registro de correo'
    ).toBeAttached();

    await page.locator('#ParametrosGeneralesCorreos .dx-link.dx-link-edit.dx-icon-edit.dx-link-icon').first().click();

    await page.locator('#ParametrosGeneralesCorreos .dx-texteditor-input').nth(6).click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(
        page.locator('#ParametrosGeneralesCorreos .dx-texteditor-input').nth(6),
        DATOS_CORREO_EDITADOS.remitente,
        {
            reemplazar: false
        }
    );

    await page.locator('#ParametrosGeneralesCorreos .dx-texteditor-input').nth(7).click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(
        page.locator('#ParametrosGeneralesCorreos .dx-texteditor-input').nth(7),
        DATOS_CORREO_EDITADOS.nombre,
        {
            reemplazar: false
        }
    );

    await page.locator('#ParametrosGeneralesCorreos .dx-texteditor-input').nth(8).click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(
        page.locator('#ParametrosGeneralesCorreos .dx-texteditor-input').nth(8),
        DATOS_CORREO_EDITADOS.cuenta,
        {
            reemplazar: false
        }
    );

    await page.locator('#ParametrosGeneralesCorreos .dx-texteditor-input').nth(9).click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    await escribir(
        page.locator('#ParametrosGeneralesCorreos .dx-texteditor-input').nth(9),
        DATOS_CORREO_EDITADOS.copiaOculta,
        {
            reemplazar: false
        }
    );

    await page.locator('#ParametrosGeneralesCorreos .dx-link.dx-link-save.dx-icon-save.dx-link-icon').first().click();

    await page.waitForTimeout(2000);
    await page.locator('#ParametrosGeneralesCorreos .dx-dropdowneditor-icon').first().click();
    await seleccionarOpcion(page, TIPO_APLICACION);

    await expect(
        page
            .locator('#ParametrosGeneralesCorreos td')
            .filter({
                hasText: DATOS_CORREO_EDITADOS.remitente
            })
            .first(),
        'No se guardó la edición'
    ).toBeAttached();

    await page
        .locator('#ParametrosGeneralesCorreos .dx-link.dx-link-delete.dx-icon-trash.dx-link-icon')
        .first()
        .click();

    await page
        .locator('span')
        .filter({
            hasText: 'Sí'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);

    await page
        .locator('#BtnGuardar span')
        .filter({
            hasText: 'Guardar'
        })
        .first()
        .click();

    await page
        .locator('.swal2-actions button')
        .filter({
            hasText: 'Aceptar'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);
    await salirIframe(page);
    await cerrarSesion(page);
};

test.describe('Prueba Parametros Mensajes Nomina - Mi Happgi 8893', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiNominaConfig.pagina);
    });

    test('[Mi Happgi 8893] Parametros Mensajes - CRUD en grid de correos', async ({ page }) => {
        await ejecutarCrudMensajes(page, miHappgiNominaConfig, ingresarAplicacionMiHappgi);
    });
});

test.describe('Prueba Parametros Mensajes Nomina - Test HappgiLite 8901', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteNominaConfig.pagina);
    });

    test('[Test HappgiLite 8901] Parametros Mensajes - CRUD en grid de correos', async ({ page }) => {
        await ejecutarCrudMensajes(page, testHappgiLiteNominaConfig, ingresarAplicacion);
    });
});
