import { test, expect } from '@playwright/test';
import { testCRMConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';
import {
    abrirGestion360,
    cerrarPestana360,
    cerrarSesion360,
    elegirEnLookup360,
    existe,
    ingresarAplicacion
} from '../../Funciones/HelpersHgi360PW.js';

/**
 * INC17 - Quitar la renovación de un contrato y guardarlo no debe mostrar un mensaje emergente
 * (test.hgi360.com, CRM > Gestión > Contratos, tercero 333344 YESICA).
 */

async function renovacionMarcada(page) {
    const renovacion = page.locator('#txtReferenciasTercero_IntRenovacion');
    const propio = await renovacion.getAttribute('aria-checked');
    const valor = propio !== null
        ? propio
        : await renovacion.locator('[aria-checked]').getAttribute('aria-checked');
    return valor === 'true';
}

async function editarContrato(page) {
    const grid = page.locator('[data-testid="gridReferenciasTercero"], #gridReferenciasTercero').filter({ visible: true }).first();
    const renovacion = page.locator('#txtReferenciasTercero_IntRenovacion');

    await expect(grid.locator('tr.dx-data-row'),
        'El tercero 333344 no tiene contratos').toBeAttached({ timeout: 20000 });
    await grid.locator('tr.dx-data-row').first().locator('[aria-label="Editar"]').click();
    await expect(renovacion, 'No abrió la edición del contrato (sin campo Renovación)').toBeVisible({ timeout: 15000 });
}

async function cambiarRenovacionYGuardar(page) {
    const renovacion = page.locator('#txtReferenciasTercero_IntRenovacion');
    const btnGuardar = page.locator('#BtnGuardarReferenciasTercero_btn, #BtnGuardarReferenciasTercero').filter({ visible: true }).first();
    const aviso = page.locator('.swal2-popup').filter({ visible: true });
    const toastError = page.locator('.erp-toast[data-type="error"]').filter({ visible: true });

    await renovacion.click();
    await btnGuardar.click();

    for (const inicio = Date.now(); Date.now() - inicio < 5000;) {
        if (await existe(aviso, 100)) {
            return (await aviso.innerText()).replace(/\s+/g, ' ').trim();
        }
        if (await existe(toastError, 100)) {
            return (await toastError.innerText()).replace(/\s+/g, ' ').trim();
        }
        await page.waitForTimeout(300);
    }

    await expect(btnGuardar, 'No se cerró la edición del contrato al guardar').toHaveCount(0, { timeout: 10000 });
    return '';
}

async function cerrarAviso(page) {
    const confirmar = page.locator('button.swal2-confirm').filter({ visible: true });
    if (await existe(confirmar, 1000)) {
        await confirmar.click();
        await page.waitForTimeout(800);
    }
}

test.describe('Prueba Contrato miERP', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testCRMConfig.pagina);
    });

    test('Prueba Renovacion Contrato CRUD ', async ({ page }) => {
        const btnGuardar = page.locator('#BtnGuardarReferenciasTercero_btn, #BtnGuardarReferenciasTercero').filter({ visible: true }).first();

        await ingresarAplicacion(page, testCRMConfig);
        await abrirGestion360(page, 'Contratos');
        await elegirEnLookup360(page, '#ReferenciasTercero_Tercero', '333344', 'YESICA');
        await page.waitForTimeout(2000);
        await editarContrato(page);
        const original = await renovacionMarcada(page);

        let mensaje = '';
        try {
            if (!original) {
                expect(await cambiarRenovacionYGuardar(page), 'No se pudo marcar la renovación del contrato').toBe('');
                await editarContrato(page);
            }
            mensaje = await cambiarRenovacionYGuardar(page);
        } finally {
            await cerrarAviso(page);
            if (await existe(btnGuardar, 1000)) {
                await page.keyboard.press('Escape');
            }
            if (original) {
                await editarContrato(page).catch(() => undefined);
                if (!await renovacionMarcada(page)) {
                    await cambiarRenovacionYGuardar(page).catch(() => undefined);
                    await cerrarAviso(page);
                }
            }
        }

        expect(mensaje, `Al quitar la renovación del contrato salió un mensaje emergente: "${mensaje}"`).toBe('');

        await cerrarPestana360(page);
        await cerrarSesion360(page);
    });
});