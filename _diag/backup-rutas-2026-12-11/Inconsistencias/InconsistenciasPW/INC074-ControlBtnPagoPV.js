import { test, expect } from '@playwright/test';
import { cerrarSesion360, existe, ingresarAplicacion } from '../../Funciones/HelpersHgi360PW.js';
import { eliminarDocumentoActual360, guardarDocumento360, nuevoDocumento360 } from '../../Funciones/HelpersDocumentos360PW.js';
import { testAdminConfig, testHappgiAdminConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';

const btnPago = page => page.locator('#BtnPago, #BtnPago_btn, #BtnPagoDocumento, #BtnPagoDocumento_btn').filter({ visible: true });
const confirmar = page => page.locator('button.swal2-confirm').filter({ visible: true });

async function elegirPrimeraDependencia(page) {
    const lista = page.locator('.dx-overlay-content').filter({ visible: true }).locator('.dx-list-item');
    if (!await page.locator('#Documento_Dependencia .dx-lookup-field').count()) {
        return;
    }
    await page.locator('#Documento_Dependencia .dx-lookup-field').click();
    if (await existe(lista.first(), 8000)) {
        await lista.first().click();
    } else {
        await page.keyboard.press('Escape');
    }
}

/**
 * TX 0101: el botón Pago solo debe estar disponible con el documento guardado y, con total 0, debe avisar
 * "El total del documento no puede ser cero (0).".
 */
async function ejecutarPrueba360(page, config) {
    await ingresarAplicacion(page, config);
    await nuevoDocumento360(page, '0101', /^\s*0101 -/);
    const pagoAntes = await btnPago(page).count() && !(await btnPago(page).first().evaluate(el => el.classList.contains('dx-state-disabled')));
    await elegirPrimeraDependencia(page);
    await guardarDocumento360(page);
    try {
        expect(pagoAntes, 'El botón de PAGO está habilitado antes de guardar el documento').toBeFalsy();
        await expect(btnPago(page).first(), 'No aparece el botón de PAGO con el documento guardado')
            .toBeAttached({ timeout: 5000 });
        const deshabilitado = await btnPago(page).first().evaluate(el => el.classList.contains('dx-state-disabled'));
        expect(deshabilitado, 'El botón de PAGO está inhabilitado con el documento guardado').toBeFalsy();
        await btnPago(page).first().click();
        await expect(
            page.locator('.swal2-popup, .erp-toast').filter({ visible: true })
                .filter({ hasText: 'El total del documento no puede ser cero (0).' }),
            'No salió el mensaje "El total del documento no puede ser cero (0)."'
        ).toBeAttached({ timeout: 10000 });
    } finally {
        if (await existe(confirmar(page), 3000)) {
            await confirmar(page).click();
        }
        await page.keyboard.press('Escape');
        await eliminarDocumentoActual360(page);
    }
    await cerrarSesion360(page);
}

test.describe('Prueba INC074 mensaje control botón Pago Admin - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('Prueba INC074 mensaje control botón Pago Admin - Test Hgi360', async ({ page }) => {
        await ejecutarPrueba360(page, testAdminConfig);
    });
});

test.describe.skip('Prueba INC074 mensaje control botón Pago Happgi', () => {
    test('Prueba INC074 mensaje control botón Pago Happgi', async ({ page }) => {
        await page.goto(testHappgiAdminConfig.pagina);
        // Pendiente: migrar con HelpersHappgiPW cuando exista.
    });
});