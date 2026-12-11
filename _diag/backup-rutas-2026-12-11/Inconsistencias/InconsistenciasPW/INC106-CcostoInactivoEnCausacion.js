import { test, expect } from '@playwright/test';
import {
    abrirMovimientos360,
    cerrarPestana360,
    cerrarSesion360,
    filtrarPor,
    ingresarAplicacion,
    escribir,
    existe
} from '../../Funciones/HelpersHgi360PW.js';
import { testAdminConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * INC106 - Causación (TX de caja) con un centro de costo inactivo: al guardar el ERP debe avisar
 * "El centro de costo seleccionado está inactivo". Si la causación llegara a guardarse, se elimina.
 */

const TERCERO = '1000099598';

async function elegirPrimera(page, lookup, filtro, texto = null) {
    await page.locator(`${lookup} .dx-lookup-field`).click();
    await filtrarPor(page, filtro);
    const opcionLista = page.locator('.dx-overlay-content').filter({ visible: true }).locator('.dx-list-item');
    const opcion = texto ? opcionLista.filter({ hasText: texto }) : opcionLista;
    await expect(opcion.first(), `No apareció ninguna opción con "${filtro}" en ${lookup}`).toBeAttached({ timeout: 10000 });
    await opcion.first().click();
}

async function ejecutarPrueba(page, config) {
    const confirmar = page.locator('button.swal2-confirm').filter({ visible: true });
    const numeroCausacion = page.locator('#txtDocumentoCausacion .dx-texteditor-input');
    const avisoCcosto = page.locator('.erp-toast, .swal2-popup, .erp-form-error__text').filter({ visible: true })
        .filter({ hasText: /centro de costo seleccionado est[aá] inactivo/i });

    await ingresarAplicacion(page, config);
    await abrirMovimientos360(page, 'Causaciones');
    await expect(page.locator('.erp-page-skeleton-toolbar').filter({ visible: true }))
        .toHaveCount(0, { timeout: 20000 });
    await page.locator('#BtnNuevoCausacionConsulta').click({ timeout: 15000 });
    await expect(page.locator('#Causacion_Transaccion .dx-lookup-field'), 'No se abrió el formulario de causaciones')
        .toBeVisible({ timeout: 15000 });
    await elegirPrimera(page, '#Causacion_Transaccion', 'CAJA');
    await elegirPrimera(page, '#Causacion_Tercero', TERCERO, new RegExp(`^\\s*${TERCERO} -`));
    await elegirPrimera(page, '#Causacion_Ccosto', 'Inactivo', /Inactivo/i);
    await escribir(page.locator('#txtDocumentoCausacion_Referencia .dx-texteditor-input'), `QA${String(Date.now()).slice(-10)}`);
    await page.locator('#BtnGuardarCausacion').click();
    await page.waitForTimeout(3000);
    const avisado = await existe(avisoCcosto.first(), 10000);
    const numero = await numeroCausacion.inputValue();
    if (numero) {
        await page.locator('#BtnEliminarCausacion').click();
        await confirmar.click({ timeout: 10000 });
        await page.waitForTimeout(2000);
    }
    expect(avisado, `No se tiene el control del centro de costo inactivo${numero ? ` (la causación ${numero} se guardó y se eliminó)` : ''}`).toBeTruthy();
    await cerrarPestana360(page);
    await cerrarSesion360(page);
}

test.describe('Prueba INC106 Control CCosto en Causaciones - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('Prueba INC106 Control CCosto en Causaciones admin - Test Hgi360', async ({ page }) => {
        await ejecutarPrueba(page, testAdminConfig);
    });
});

// [02-nov-2026] Comentado: solo se corren las pruebas en ambientes de test (test.hgi360.com / test.happgi.com).
// fixture `Prueba INC106 Control CCosto en Causaciones - Hgi360`
//     .page(hgiAdminConfig.pagina)
//     .afterEach(async t => {
//         await limpiarCacheChromeTestCafe(t);
//     });

// test('Prueba INC106 Control CCosto en Causaciones admin - Hgi360', async t => {
//     await ejecutarPrueba(t, hgiAdminConfig);
// });