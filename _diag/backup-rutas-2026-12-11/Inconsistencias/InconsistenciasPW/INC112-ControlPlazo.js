import { test, expect } from '@playwright/test';
import {
    abrirMaestros360,
    accionFilaGrid360,
    buscarEnGrid360,
    cerrarPestana360,
    cerrarSesion360,
    guardarMaestro360,
    ingresarAplicacion,
    TERCERO,
    escribir,
    existe
} from '../../Funciones/HelpersHgi360PW.js';
import { eliminarDocumentoActual360, nuevoDocumento360 } from '../../Funciones/HelpersDocumentos360PW.js';
import { testAdminConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * INC112 - Control del plazo (máximo 32767 días): el documento 01FE no se guarda con plazo 32768 y el maestro de
 * terceros limita el plazo a 32767. El plazo del tercero se restaura al valor original.
 */

const PLAZO_MAXIMO = '32767';
const PLAZO_EXCEDENTE = '32768';
const PLAZO_EXCESIVO = '99999999999';
const MSG_PLAZO_DOCUMENTO = /El plazo no puede ser mayor a 32767 d[ií]as/;

async function escribirPlazo(page, input, valor) {
    await input.click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');
    await escribir(input, valor);
    await page.keyboard.press('Tab');
    await page.waitForTimeout(800);
}

async function validarPlazoDocumento(page) {
    const inputPlazoDocumento = page.locator('#txtDocumento_Plazo .dx-texteditor-input');
    const numeroDocumento = page.locator('#txtDocumento .dx-texteditor-input');

    await nuevoDocumento360(page, '01FE', /^\s*01FE -/i);
    await expect(inputPlazoDocumento, 'El documento 01FE no muestra el campo Plazo').toBeAttached({ timeout: 10000 });
    await escribirPlazo(page, inputPlazoDocumento, PLAZO_EXCEDENTE);
    await page.locator('#BtnGuardarDocumento_btn').filter({ visible: true }).click();
    const aviso = page.locator('.erp-toast, .swal2-popup, .erp-form-error__text').filter({ visible: true }).filter({ hasText: MSG_PLAZO_DOCUMENTO });
    const avisado = await existe(aviso.first(), 10000);
    await page.waitForTimeout(2000);
    const numero = await numeroDocumento.inputValue();
    if (numero) {
        await eliminarDocumentoActual360(page);
    }
    await cerrarPestana360(page);
    const confirmar = page.locator('button.swal2-confirm').filter({ visible: true });
    if (await existe(confirmar.first(), 2000)) {
        await confirmar.first().click();
    }
    expect(avisado, `No se mostró "El plazo no puede ser mayor a 32767 días"${numero ? ` (se guardó el documento ${numero}, se eliminó)` : ''}`).toBeTruthy();
}

async function validarPlazoTercero(page) {
    const inputPlazoTercero = page.locator('#txtTercero_Plazo .dx-texteditor-input');

    await abrirMaestros360(page, 'Terceros', 'terceros');
    await buscarEnGrid360(page, 'gridTerceros', TERCERO);
    await page.waitForTimeout(1500);
    await accionFilaGrid360(page, 'gridTerceros', TERCERO, 'Editar');
    const condiciones = page.locator('.dx-tab, [role="tab"]').filter({ visible: true }).filter({ hasText: /Condiciones comerciales/i });
    if (await existe(condiciones.first(), 15000)) {
        await condiciones.first().click();
        await page.waitForTimeout(1500);
    }
    await expect(inputPlazoTercero, 'El tercero no muestra el campo Plazo (#txtTercero_Plazo)').toBeAttached({ timeout: 15000 });
    const original = await inputPlazoTercero.inputValue();
    await escribirPlazo(page, inputPlazoTercero, PLAZO_EXCEDENTE);
    const conExcedente = await inputPlazoTercero.inputValue();
    await escribirPlazo(page, inputPlazoTercero, PLAZO_EXCESIVO);
    const conExcesivo = await inputPlazoTercero.inputValue();
    await escribirPlazo(page, inputPlazoTercero, original || '0');
    await guardarMaestro360(page, 'Tercero');
    await cerrarPestana360(page);
    expect(conExcedente.replace(/\D/g, ''), `El plazo del tercero con ${PLAZO_EXCEDENTE} quedó en ${conExcedente}`).toBe(PLAZO_MAXIMO);
    expect(conExcesivo.replace(/\D/g, ''), `El plazo del tercero con ${PLAZO_EXCESIVO} quedó en ${conExcesivo}`).toBe(PLAZO_MAXIMO);
}

async function ejecutarPrueba(page, config) {
    await ingresarAplicacion(page, config);
    let errorDocumento = null;
    try {
        await validarPlazoDocumento(page);
    } catch (e) {
        errorDocumento = e;
    }
    await validarPlazoTercero(page);
    if (errorDocumento) {
        throw errorDocumento;
    }
    await cerrarSesion360(page);
}

test.describe('INC112 Control plazo - Test Hgi360 Admin', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('INC112 Control plazo - Test Hgi360 Admin', async ({ page }) => {
        await ejecutarPrueba(page, testAdminConfig);
    });
});

// [02-nov-2026] Comentado: solo se corren las pruebas en ambientes de test (test.hgi360.com / test.happgi.com).
// fixture `INC112 Control plazo - Hgi360 Admin`
//     .page(hgiAdminConfig.pagina)
//     .afterEach(async t => {
//         await limpiarCacheChromeTestCafe(t);
//     });

// test('INC112 Control plazo - Hgi360 Admin', async t => {
//     await ejecutarPrueba(t, hgiAdminConfig);
// });