import { test, expect } from '@playwright/test';
import {
    abrirGestion360,
    cerrarPestana360,
    cerrarSesion360,
    elegirEnLookup360,
    escribirFecha360,
    existe,
    ingresarAplicacion
} from '../../Funciones/HelpersHgi360PW.js';
import { testCRMConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * INC57 - Las fechas de inicio y fin de un contrato quedan guardadas como se escribieron
 * (test.hgi360.com, CRM > Gestión > Contratos, tercero 1000099598).
 * Crea un contrato con código de licencia único (25-03-2026 a 30-03-2026), lo busca de nuevo y lo elimina.
 */

const CODIGO = `9${String(Date.now()).slice(-6)}`;
const FECHA_INICIO = '2026-03-25';
const FECHA_FIN = '2026-03-30';

async function lookupsVacios(page) {
    return page.evaluate(() => Array.from(document.querySelectorAll('[id^="txtReferenciasTercero_"]'))
        .filter(nodo => {
            const campo = nodo.querySelector('.dx-lookup-field');
            return campo && nodo.getClientRects().length && !campo.innerText.trim();
        })
        .map(nodo => nodo.id));
}

async function abrirContratosDelTercero(page) {
    const grid = page.locator('[data-testid="gridReferenciasTercero"], #gridReferenciasTercero').filter({ visible: true }).nth(0);
    await abrirGestion360(page, 'Contratos');
    await elegirEnLookup360(page, '#ReferenciasTercero_Tercero', '1000099598', '1000099598');
    const actualizar = page.locator('#BtnActualizarReferenciasTercero_btn, #BtnActualizarReferenciasTercero').filter({ visible: true });
    if (await existe(actualizar.first(), 3000)) {
        await actualizar.nth(0).click();
    }
    await expect(grid, 'No cargó la grid de contratos').toBeAttached({ timeout: 20000 });
    await page.waitForTimeout(3000);
    return grid;
}

const textoFilas = async (grid) => {
    const filas = grid.locator('tr.dx-data-row');
    const total = Math.min(await filas.count(), 5);
    const textos = [];
    for (let i = 0; i < total; i++) {
        textos.push((await filas.nth(i).innerText()).replace(/\s+/g, ' ').trim());
    }
    return textos.join(' | ') || 'sin filas';
};

async function eliminarContratosPrevios(page, grid) {
    const previos = grid.locator('tr.dx-data-row').filter({ hasText: /2026-03-25|25\/03\/2026/ })
        .filter({ hasText: /2026-03-30|30\/03\/2026/ });
    const confirmar = page.locator('button.swal2-confirm').filter({ visible: true });
    for (let i = 0; i < 5 && await existe(previos.first(), 3000); i++) {
        await previos.nth(0).locator('[aria-label="Eliminar"]').click();
        await confirmar.click({ timeout: 10000 });
        await page.waitForTimeout(3000);
    }
}

async function eliminarContratoSiExiste(page, grid, filaContrato) {
    const confirmar = page.locator('button.swal2-confirm').filter({ visible: true });
    if (await existe(filaContrato, 3000)) {
        await filaContrato.nth(0).locator('[aria-label="Eliminar"]').click();
        await confirmar.click({ timeout: 10000 });
        await expect(filaContrato, `No se eliminó el contrato ${CODIGO}`).toHaveCount(0, { timeout: 15000 });
    }
}

async function crearContrato(page, grid, btnGuardar) {
    const nuevo = page.locator('[id^="BtnNuevoReferenciasTercero"]').filter({ visible: true });
    if (await nuevo.count()) {
        await nuevo.nth(0).click();
    } else {
        await grid.locator('.dx-icon-add').nth(0).click();
    }
    await expect(page.locator('#txtReferenciasTercero_StrCodLic'), 'No abrió el formulario del contrato')
        .toBeVisible({ timeout: 15000 });
    await page.locator('#txtReferenciasTercero_StrCodLic .dx-texteditor-input').fill(CODIGO);
    await page.locator('#txtReferenciasTercero_IntDocumento .dx-texteditor-input').fill(CODIGO);
    for (const id of await lookupsVacios(page)) {
        await page.locator(`#${id} .dx-lookup-field`).click();
        const opcion = page.locator('.dx-overlay-content').filter({ visible: true }).locator('.dx-list-item');
        if (await existe(opcion.first(), 5000)) {
            await opcion.nth(0).click();
        } else {
            await page.keyboard.press('Escape');
        }
    }
    await escribirFecha360(page, '#txtReferenciasTercero_DatFechaI', FECHA_INICIO);
    await escribirFecha360(page, '#txtReferenciasTercero_DatFechaF', FECHA_FIN);
    await btnGuardar.click();
    const error = page.locator('.erp-toast[data-type="error"], .erp-form-error__text, .swal2-popup').filter({ visible: true });
    if (await existe(error.first(), 4000)) {
        const msg = (await error.first().innerText()).replace(/\s+/g, ' ').trim();
        expect(false, `No se guardó el contrato: ${msg} (contratos del tercero en la grid: ${await textoFilas(grid)})`).toBeTruthy();
    }
    await expect(btnGuardar, 'No se cerró el formulario del contrato al guardar').toHaveCount(0, { timeout: 15000 });
}

const aTextoGrid = fecha => {
    const [a, m, d] = fecha.split('-');
    return new RegExp(`${a}-${m}-${d}|${d}/${m}/${a}`);
};

test.describe('Prueba INC057 CRM testerp', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testCRMConfig.pagina);
    });

    test('Prueba INC057 Fecha contrato CRM testerp', async ({ page }) => {
        const btnGuardar = page.locator('#BtnGuardarReferenciasTercero_btn, #BtnGuardarReferenciasTercero').filter({ visible: true }).nth(0);
        const confirmar = page.locator('button.swal2-confirm').filter({ visible: true });

        await ingresarAplicacion(page, testCRMConfig);
        let grid = await abrirContratosDelTercero(page);
        await eliminarContratosPrevios(page, grid);

        const filaContrato = () => grid.locator('tr.dx-data-row').filter({ hasText: CODIGO });

        try {
            await crearContrato(page, grid, btnGuardar);
            await cerrarPestana360(page);
            grid = await abrirContratosDelTercero(page);
            if (!(await existe(filaContrato(), 15000))) {
                expect(false, `No aparece el contrato ${CODIGO}. Filas: ${await textoFilas(grid)}`).toBeTruthy();
            }
            const texto = await filaContrato().nth(0).innerText();
            expect(aTextoGrid(FECHA_INICIO).test(texto), `El contrato no muestra la fecha de inicio ${FECHA_INICIO}: ${texto}`).toBeTruthy();
            expect(aTextoGrid(FECHA_FIN).test(texto), `El contrato no muestra la fecha de fin ${FECHA_FIN}: ${texto}`).toBeTruthy();
        } finally {
            if (await confirmar.count()) {
                await confirmar.click();
            }
            if (await btnGuardar.count()) {
                await page.keyboard.press('Escape');
            }
            await eliminarContratoSiExiste(page, grid, filaContrato()).catch(() => undefined);
        }

        await cerrarPestana360(page);
        await cerrarSesion360(page);
    });
});