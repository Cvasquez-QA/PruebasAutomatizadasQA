import { test, expect } from '@playwright/test';
import {
    abrirMovimientos360,
    cerrarPestana360,
    cerrarSesion360,
    filtrarPor,
    ingresarAplicacion,
    seleccionarOpcion,
    parseValorNumerico,
    esVisible,
    escribir
} from '../../../../../../Funciones/HelpersHgi360PW.js';
import { testAdminConfig, hgiAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

const TX_DOCUMENTO = '25';

const CANTIDAD_1 = '1';
const VALOR_UNITARIO_1 = '1000';
const TERCERO = '1000099598'
const TERCERO_NUEVO = 'hgi';
const CLASE = '01';
const SUCURSAL = 'GENERAL';
var docRef = 0; 
const TX_CAUSACION = '04'
const CUENTA_1 = '11050501';
const VALOR_ESPERADO = '1000';

async function ejecutarPrueba(page, config, ingresar) {
    await ingresar(page, config);
        await abrirMovimientos360(page, 'Causaciones');
        await page.locator('#ListagridDocumentosCausaciones .dx-icon.dx-icon-add').first().click();
        await page.waitForTimeout(4000);
        await page.locator('#Causacion_Transaccion .dx-lookup-field').first().click();
        await filtrarPor(page,TX_CAUSACION)
        await seleccionarOpcion(page, TX_CAUSACION)
        /*
        await escribir(page.locator('#Causacion_Transaccion .dx-lookup-field'), 'CAUSACIONES', { reemplazar: false });
        await page.waitForTimeout(1500);
        await page.keyboard.press('ArrowDown');
        await page.keyboard.press('Enter');
        await page.waitForTimeout(1500);
        */
        await page.locator('#Causacion_Tercero .dx-lookup-field').first().click();
        await filtrarPor(page,TERCERO)
        await seleccionarOpcion(page, TERCERO)
        await page.locator('#Causacion_Clase .dx-lookup-field').first().click();
            await filtrarPor(page,CLASE)
            await seleccionarOpcion(page, CLASE)
        await page.locator('#Causacion_Sucursal .dx-lookup-field').first().click();
        await filtrarPor(page,SUCURSAL)
        await seleccionarOpcion(page, SUCURSAL)
         await page.locator('#BtnGuardarCausacion span').filter({ hasText: 'Guardar' }).first().click();
            while (await esVisible(page.locator('#swal2-content').filter({ hasText: 'existe' }))){
                await page.locator('button').filter({ hasText: 'Aceptar' }).first().click();
                await page.locator('#txtDocumentoCausacion_Referencia .dx-texteditor-input').first().click();
                await page.keyboard.press('Control+A');
                await page.keyboard.press('Backspace');
                docRef = docRef + 1;
                await escribir(page.locator('#txtDocumentoCausacion_Referencia .dx-texteditor-input'), String(docRef), { reemplazar: false });
                await page.locator('#BtnGuardarCausacion span').filter({ hasText: 'Guardar' }).first().click();
            }

        await page.locator('#txtCausacion_Detalle_Cuenta_1 .dx-icon.dx-icon-search').first().click();
        await page.waitForTimeout(3000);
        await page.locator('td').filter({ hasText: CUENTA_1 }).first().dblclick();
        await page.keyboard.press('Enter');
        await escribir(page.locator('#txtdocumento_detalle_causacion_cursor_1'), 'pruebaCausacion', { reemplazar: false });
        await page.keyboard.press('Enter');
        await page.locator('#txtdocumento_detalle_causacion_Valor_cursor_1').first().dblclick();
        await page.keyboard.press('Control+A');
        await page.keyboard.press('Backspace');
        await escribir(page.locator('#txtdocumento_detalle_causacion_Valor_cursor_1'), VALOR_ESPERADO, { reemplazar: false });
        await page.keyboard.press('Enter');
        /*
        await page.keyboard.press('Enter');
                await page.keyboard.press('Enter');
                await page.keyboard.press('Enter');
                await page.keyboard.press('Enter');
                await page.keyboard.press('Enter');
                await page.keyboard.press('Enter');
                await page.keyboard.press('Enter');
                await page.keyboard.press('Enter');
        */
        await page.locator('#txtdocumento_detalle_causacion_Boton_1 .dx-icon.dx-icon-check').first().click();
        const numCausacion = page.locator('#txtDocumentoCausacion');
        const numero = await numCausacion.first().inputValue();
        await page.locator('#BtnAtrasCausacion span').filter({ hasText: 'Atrás' }).first().click();
        await page.locator('#ListagridDocumentosCausaciones .dx-icon.dx-icon-add').first().click();
        await page.waitForTimeout(3000);
        await page.locator('#Causacion_Transaccion .dx-lookup-field').first().click();
        await filtrarPor(page,TX_CAUSACION)
        await seleccionarOpcion(page, TX_CAUSACION)
        await escribir(page.locator('#txtDocumentoCausacion'), numero, { reemplazar: false });
        await page.keyboard.press('Enter');
        await page.waitForTimeout(3000);
            const valorCausacion = await parseValorNumerico(page, page.locator('#txtDocumentoCausacion_Total .dx-texteditor-input'));
            expect(valorCausacion, 'El valor no es el total de la causacion creada previamente').toEqual(parseInt(VALOR_ESPERADO, 10));
        await page.locator('#BtnEliminarCausacion .dx-icon.dx-icon-trash').first().click();
        await page.locator('.swal2-actions button').filter({ hasText: 'Aceptar' }).first().click();
        await page.waitForTimeout(2000);
    
        await cerrarPestana360(page);
        await cerrarSesion360(page);
}

test.describe('Prueba Causaciones - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('Prueba Causaciones admin - Test Hgi360', async ({ page }) => {
        await ejecutarPrueba(page, testAdminConfig, ingresarAplicacion);
    });
});

test.describe('Prueba Causaciones - Hgi360 Admin', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(hgiAdminConfig.pagina);
    });

    test('Prueba Causaciones admin - Hgi360 Admin', async ({ page }) => {
        await ejecutarPrueba(page, hgiAdminConfig, ingresarAplicacion);
    });
});
