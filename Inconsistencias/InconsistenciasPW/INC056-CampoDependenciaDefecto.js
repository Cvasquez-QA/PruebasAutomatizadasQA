import { test, expect } from '@playwright/test';
import { cerrarSesion360, existe, ingresarAplicacion } from '../../Funciones/HelpersHgi360PW.js';
import {
    eliminarDocumentoActual360,
    elegirTerceroDocumento,
    guardarDocumento360,
    nuevoDocumento360
} from '../../Funciones/HelpersDocumentos360PW.js';
import { testAdminConfig, testPosWebConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * INC056 - TX INC056 exige dependencia: sin ella Guardar muestra "Debe seleccionar la dependencia"; con una
 * dependencia (o con el tercero 1000099598) el documento se guarda. Los documentos se eliminan.
 */

const MENSAJE = /Debe seleccionar la dependencia/i;
const avisoDependencia = page => page.locator('.erp-form-error__text, .dx-validationsummary-item, .erp-toast, .swal2-popup')
    .filter({ visible: true }).filter({ hasText: MENSAJE });
const numeroDocumento = page => page.locator('#txtDocumento .dx-texteditor-input');

async function ejecutarPrueba(page, config) {
    await ingresarAplicacion(page, config);
    await nuevoDocumento360(page, 'INC056', 'INC056');
    await page.locator('#BtnGuardarDocumento_btn').filter({ visible: true }).click();
    await expect(avisoDependencia(page).first(), 'No muestra el mensaje de seleccionar la dependencia')
        .toBeAttached({ timeout: 10000 });
    await expect(numeroDocumento(page), 'Guardó el documento sin dependencia').toHaveValue('');
    const confirmar = page.locator('button.swal2-confirm').filter({ visible: true });
    if (await existe(confirmar, 2000)) {
        await confirmar.click();
    }

    await page.locator('#Documento_Dependencia .dx-lookup-field').click();
    const lista = page.locator('.dx-overlay-content').filter({ visible: true }).locator('.dx-list-item');
    await expect(lista.first(), 'La lista de dependencias está vacía').toBeAttached({ timeout: 10000 });
    await lista.nth(0).click();
    await guardarDocumento360(page);
    await expect(avisoDependencia(page), 'Muestra el mensaje de seleccionar la dependencia').toHaveCount(0);
    await eliminarDocumentoActual360(page);

    await nuevoDocumento360(page, 'INC056', 'INC056', { abrir: false });
    await elegirTerceroDocumento(page, '1000099598');
    await page.locator('#BtnGuardarDocumento_btn').filter({ visible: true }).click();
    await page.waitForTimeout(3000);
    const guardado = await numeroDocumento(page).inputValue();
    const conAviso = await avisoDependencia(page).count();
    if (guardado) {
        await eliminarDocumentoActual360(page);
    }
    expect(conAviso, 'Con el tercero 1000099598 muestra el mensaje de seleccionar la dependencia').toBe(0);
    expect(guardado, 'Con el tercero 1000099598 el documento no se guardó').toBeTruthy();
    await cerrarSesion360(page);
}

test.describe('Prueba dependencia 0 Admin - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('Prueba dependencia 0 Admin - Test Hgi360', async ({ page }) => {
        await ejecutarPrueba(page, testAdminConfig);
    });
});

test.describe('Prueba dependencia 0 Pos - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPosWebConfig.pagina);
    });

    test('Prueba dependencia 0 Pos - Test Hgi360', async ({ page }) => {
        await ejecutarPrueba(page, testPosWebConfig);
    });
});