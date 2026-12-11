import { test, expect } from '@playwright/test';
import {
    abrirMovimientos360,
    cerrarPestana360,
    cerrarSesion360,
    crearDocumento360,
    eliminarDocumento360,
    filtrarPor,
    ingresarAplicacion,
    parseValorNumerico,
    seleccionarOpcion,
    TERCERO,
    TERCERO_TEXTO,
    escribir
} from '../../../../../../Funciones/HelpersHgi360PW.js';
import { testAdminConfig, hgiAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
const FILTRO_FECHA = page => page.locator('#gridCartera [role="columnheader"]').filter({ hasText: 'Fecha' });
const TX_PAGO = 'RECIBO DE CAJA';
const FORMA_PAGO = '01';
const BANCO = '01';
const NATURALEZA = '1';

async function ejecutarPruebaPagoscopy(page, config) {
    await ingresarAplicacion(page, config);
        const { valorDocumento, numeroDocumento } = await crearDocumento360(page);
        await abrirMovimientos360(page, 'Pagos');
        await page.locator('#ListagridDocumentosPago .dx-icon.dx-icon-add').first().click();
        await page.waitForTimeout(2000);
        await page.locator('#TxtDocumentosPago_Transaccion .dx-lookup-field').first().click();
    await seleccionarOpcion(page, TX_PAGO);
    await page.locator('#TxtDocumentosPago_Tercero .dx-lookup-field').first().click();
        await filtrarPor(page, TERCERO);
        await seleccionarOpcion(page, TERCERO_TEXTO);
        await page.locator('#BtnGrabarDocumentosPago .dx-icon.dx-icon-save').first().click();
        await page.waitForTimeout(3000);
        await FILTRO_FECHA(page).first().click();
        await page.waitForTimeout(2000);
        await FILTRO_FECHA(page).first().click();

        const filaDocumento = page.locator('#gridCartera tr').filter({ hasText: numeroDocumento });

        await expect(filaDocumento.first(), `No se encontró el documento ${numeroDocumento}`).toBeAttached();
        await filaDocumento.locator('[class^="dx-button-mode-contained dx-link dx-link-download"], a, i, button').nth(0).click();
        await page.waitForTimeout(2000);
        await expect(page.locator('#txtdocumento_documento_pago_cursor_1').first()).toHaveValue(String(numeroDocumento));
        await escribir(page.locator('#txtDocPago_Banco_FormaPago_cursor_1'), FORMA_PAGO, { reemplazar: false });
        await page.keyboard.press('Enter');
        await escribir(page.locator('#txtDocPago_Banco_Banco_cursor_1'), BANCO, { reemplazar: false });
        await page.keyboard.press('Enter');
        await escribir(page.locator('#txtdocumento_DocRef_pago_DocRef_cursor_1'), numeroDocumento, { reemplazar: false });
        await page.keyboard.press('Enter');
        await escribir(page.locator('#txtDocPago_Banco_Naturaleza_cursor_1'), NATURALEZA, { reemplazar: false });
        await page.keyboard.press('Enter');
        await escribir(page.locator('#txtdocumento_banco_pago_Valor_cursor_1'), String(valorDocumento), { reemplazar: false });
        await page.keyboard.press('Enter');
        await page.keyboard.press('Enter');
        await page.waitForTimeout(2000);
        await page.waitForTimeout(10000);
        const diferencia = await parseValorNumerico(page, '#TxtDocumentosPago_Diferencia .dx-texteditor-input');

        expect(diferencia, 'La diferencia del pago debe ser 0').toEqual(0);

        await page.locator('#BtnGrabarDocumentosPago div').filter({ hasText: 'Guardar' }).first().click();
        await page.waitForTimeout(2000);
        await page.locator('#BtnAnularDocumentosPago').locator('div, span').filter({ hasText: 'Eliminar' }).first().click();
        await page.locator('button').filter({ hasText: 'Aceptar' }).first().click();
        await page.waitForTimeout(2000);
        await cerrarPestana360(page);
        await eliminarDocumento360(page, numeroDocumento);
        await cerrarPestana360(page);
        await cerrarSesion360(page);
}

test.describe('CRUD_Pagos_copy - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('Prueba CRUD Pago - Recibo de Caja - Test Hgi360', async ({ page }) => {
        await ejecutarPruebaPagoscopy(page, testAdminConfig);
    });
});

test.describe('CRUD_Pagos_copy - Hgi360 Admin', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(hgiAdminConfig.pagina);
    });

    test('Prueba CRUD Pago - Recibo de Caja - Hgi360 Admin', async ({ page }) => {
        await ejecutarPruebaPagoscopy(page, hgiAdminConfig);
    });
});
