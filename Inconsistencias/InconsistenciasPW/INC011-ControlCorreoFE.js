import { test, expect } from '@playwright/test';
import { testPosWebConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';
import {
    abrirHerramientas360,
    cerrarPestana360,
    cerrarSesion360,
    elegirEnLookup360,
    eliminarFilaSiExiste360,
    escribir,
    existe,
    ingresarAplicacion
} from '../../Funciones/HelpersHgi360PW.js';
import { abrirMaestroConfig360 } from '../../Funciones/MenuMaestros360PW.js';
import { abrirPuntoDeVenta360, elegirTransaccionPV, salirPuntoDeVenta360 } from '../../Funciones/HelpersPos360PW.js';

/**
 * INC11 - Control del formato del Email de Factura Electrónica (test.hgi360.com, POS).
 */

const MENSAJE = /Email de Factura Electr[oó]nica no tiene el format/i;
const CORREOS_INVALIDOS = ['pruebacorreo', 'pruebacorreo@', 'pruebacorreo@dominio'];
const CORREO_VALIDO = 'pruebacorreo@dominio.com';
const IDENTIFICACION = '10101010';

async function hayMensaje(page, espera = 6000) {
    for (const inicio = Date.now(); Date.now() - inicio < espera;) {
        const texto = await page.evaluate(() => document.body.innerText);
        if (MENSAJE.test(texto)) {
            return true;
        }
        await page.waitForTimeout(300);
    }
    return false;
}

async function cerrarAviso(page) {
    const confirmar = page.locator('button.swal2-confirm').filter({ visible: true });
    if (await existe(confirmar, 2000)) {
        await confirmar.click();
        await page.waitForTimeout(800);
    }
}

async function abrirParametrosDefecto(page) {
    await abrirHerramientas360(page, 'Parámetros');
    await page.locator('#tabs_parametros_Defecto').click({ timeout: 20000 });
    await expect(page.locator('#txtPG_EmailFE .dx-texteditor-input'),
        'No se ve el Email de Factura Electrónica en Parámetros > Defecto').toBeAttached({ timeout: 15000 });
}

async function guardarEmailParametro(page, correo) {
    const emailParametro = page.locator('#txtPG_EmailFE .dx-texteditor-input');
    const btnEditar = page.locator('#BtnEditar_btn, #BtnEditar').filter({ visible: true }).first();
    const btnGuardar = page.locator('#BtnGuardar_btn, #BtnGuardar').filter({ visible: true }).first();

    if (await existe(btnEditar, 1000)) {
        await btnEditar.click();
        await page.waitForTimeout(1000);
    }
    await escribir(emailParametro, correo);
    await btnGuardar.click();
}

test.describe('Inconsistencias Erp Web', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPosWebConfig.pagina);
    });

    test('INC11-ControlCorreoFE', async ({ page }) => {
        const emailParametro = page.locator('#txtPG_EmailFE .dx-texteditor-input');
        const btnGuardar = page.locator('#BtnGuardar_btn, #BtnGuardar').filter({ visible: true }).first();
        const cancelarCreacion = page.locator('#PuntoDeVenta_ModalCrearTerceros_BtnCancelar').filter({ visible: true });

        await ingresarAplicacion(page, testPosWebConfig);
        await abrirParametrosDefecto(page);
        const original = await emailParametro.inputValue() || '';

        try {
            for (const correo of CORREOS_INVALIDOS) {
                await guardarEmailParametro(page, correo);
                expect(await hayMensaje(page),
                    `Parámetros dejó guardar el Email de Factura Electrónica "${correo}" sin formato`).toBeTruthy();
                await cerrarAviso(page);
            }
            await guardarEmailParametro(page, CORREO_VALIDO);
            expect(await hayMensaje(page, 3000),
                `Parámetros rechazó el Email de Factura Electrónica válido "${CORREO_VALIDO}"`).toBeFalsy();
            await cerrarAviso(page);
        } finally {
            await cerrarAviso(page);
            if ((await emailParametro.inputValue() || '') !== original || await existe(btnGuardar, 1000)) {
                await guardarEmailParametro(page, original).catch(() => undefined);
                await cerrarAviso(page);
            }
        }
        await cerrarPestana360(page);

        await abrirMaestroConfig360(page, testPosWebConfig, 'Terceros', 'terceros');
        await eliminarFilaSiExiste360(page, 'gridTerceros', IDENTIFICACION);
        await cerrarPestana360(page);
        await abrirPuntoDeVenta360(page);
        await elegirTransaccionPV(page);

        try {
            await page.locator('#PuntoDeVenta_Tercero .dx-lookup-field').click();
            await page.locator('#PuntoDeVenta_Tercero_BtnCrear').filter({ visible: true }).click({ timeout: 10000 });
            await expect(page.locator('#PuntoDeVenta_CrearTercero_EmailFE'),
                'No se ve el Email de Factura Electrónica en la creación de terceros del Punto de Venta').toBeVisible({ timeout: 10000 });

            await escribir(page.locator('#PuntoDeVenta_CrearTercero_Identificacion .dx-texteditor-input'), IDENTIFICACION);
            await page.keyboard.press('Enter');
            await expect(page.locator('.swal2-popup').filter({ visible: true }).filter({ hasText: /ya existe un tercero/i }),
                `El tercero ${IDENTIFICACION} ya existe: no se borró antes de la prueba`).toHaveCount(0, { timeout: 3000 });

            await escribir(page.locator('#PuntoDeVenta_CrearTercero_PrimerApellido .dx-texteditor-input'), 'Vasquez');
            await escribir(page.locator('#PuntoDeVenta_CrearTercero_PrimerNombre .dx-texteditor-input'), 'CAMILO');
            await page.locator('#PuntoDeVenta_CrearTercero_DatosExtras .crear-tercero-pos-datos-extras__titulo').click();
            await elegirEnLookup360(page, '#PuntoDeVenta_CrearTercero_TipoPersona', '1 - Natural');

            const emailTercero = page.locator('#PuntoDeVenta_CrearTercero_EmailFE .dx-texteditor-input');
            const guardarTercero = page.locator('#PuntoDeVenta_ModalCrearTerceros_BtnAceptar').filter({ visible: true });
            const errorFormulario = page.locator('.erp-form-error__text, .erp-toast[data-type="error"], .swal2-popup').filter({ visible: true });

            for (const correo of CORREOS_INVALIDOS) {
                await escribir(emailTercero, correo);
                await page.keyboard.press('Tab');
                await guardarTercero.click();
                await expect(errorFormulario,
                    `La creación de terceros del Punto de Venta guardó el tercero con el correo "${correo}" sin formato`).toBeAttached({ timeout: 6000 });
                const texto = (await errorFormulario.innerText()).replace(/\s+/g, ' ').trim();
                expect(/correo|e-?mail/i.test(texto),
                    `Con el correo "${correo}" el Punto de Venta no avisó del formato del correo sino: "${texto}"`).toBeTruthy();
                await cerrarAviso(page);
            }
        } finally {
            await cerrarAviso(page);
            if (await existe(cancelarCreacion, 1000)) {
                await cancelarCreacion.click();
                await page.waitForTimeout(1000);
            }
            await cerrarAviso(page);
            if (await existe(page.locator('#PuntoDeVenta_BtnSalir').filter({ visible: true }), 1000)) {
                await salirPuntoDeVenta360(page);
            }
            await abrirMaestroConfig360(page, testPosWebConfig, 'Terceros', 'terceros').catch(() => undefined);
            await eliminarFilaSiExiste360(page, 'gridTerceros', IDENTIFICACION).catch(() => undefined);
            await cerrarPestana360(page).catch(() => undefined);
        }

        await cerrarSesion360(page);
    });
});