import { test, expect } from '@playwright/test';
import {
    cancelarMaestro360,
    cerrarSesion360,
    editarTransaccion360,
    ingresarAplicacion,
    existe
} from '../../Funciones/HelpersHgi360PW.js';
import { testAdminConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * INC115 - TX 01QA, pestaña Defecto: cada lookup se puede limpiar con "Limpiar" y queda vacío.
 * No se guarda la transacción (se cancela la edición).
 */

const TX = '01QA';
const CAMPOS_DEFECTO = [
    '#TxtTransaccion_TerceroDef',
    '#TxtTransaccion_TerceroMandatarioDef',
    '#TxtTransaccion_TerceroAuxDef',
    '#TxtTransaccion_ClaseDef',
    '#TxtTransaccion_FP_Anticipos',
    '#TxtTransaccion_BodegaDef',
    '#TxtTransaccion_SucursalDef',
    '#TxtTransaccion_CCostoDef',
    '#TxtTransaccion_SubCCostoDef',
    '#TxtTransaccion_TransaccionDef',
    '#TxtTransaccion_CboCptoDocAdicional'
];

const vacio = texto => texto === '' || /^(Seleccione|Select)/i.test(texto);

async function textoLookup(page, campo) {
    return (await page.locator(`${campo} .dx-lookup-field`).innerText()).replace(/\s+/g, ' ').trim();
}

async function ejecutarPrueba(page, config) {
    const btnLimpiar = page.locator('.dx-overlay-content, .dx-popup-wrapper').filter({ visible: true })
        .locator('.dx-button, button').filter({ hasText: 'Limpiar' });

    await ingresarAplicacion(page, config);
    await editarTransaccion360(page, TX, 'Defecto');
    const errores = [];
    for (const campo of CAMPOS_DEFECTO) {
        if (!await existe(page.locator(`${campo} .dx-lookup-field`))) {
            errores.push(`${campo}: no existe`);
            continue;
        }
        await page.locator(`${campo} .dx-lookup-field`).click();
        if (!await existe(btnLimpiar.first(), 5000)) {
            errores.push(`${campo}: el lookup no tiene botón Limpiar`);
            await page.keyboard.press('Escape');
            continue;
        }
        await btnLimpiar.first().click();
        await page.waitForTimeout(500);
        const texto = await textoLookup(page, campo);
        if (!vacio(texto)) {
            errores.push(`${campo}: quedó "${texto}"`);
        }
    }
    await cancelarMaestro360(page, 'Transaccion');
    const confirmar = page.locator('button.swal2-confirm').filter({ visible: true });
    if (await existe(confirmar.first(), 2000)) {
        await confirmar.first().click();
    }
    expect(errores.join(' | '), `Valores por defecto que no se limpian: ${errores.join(' | ')}`).toBe('');
    await cerrarSesion360(page);
}

test.describe('INC115 Valores defecto TX - Test Hgi360 Admin', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('INC115 Valores defecto TX - Test Hgi360 Admin', async ({ page }) => {
        await ejecutarPrueba(page, testAdminConfig);
    });
});
/*
fixture `INC115 Valores defecto TX - Hgi360 Admin`
    .page(hgiAdminConfig.pagina)
    .afterEach(async t => {
        await limpiarCacheChromeTestCafe(t);
    });

test('INC115 Valores defecto TX - Hgi360 Admin', async t => {
    await ejecutarPrueba(t, hgiAdminConfig);
});
*/