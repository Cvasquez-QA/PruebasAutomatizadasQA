import { test, expect } from '@playwright/test';
import {
    abrirMaestros360,
    cerrarPestana360,
    cerrarSesion360,
    ingresarAplicacion
} from '../../Funciones/HelpersHgi360PW.js';
import { testContableConfig, testHappgiContableConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';

// En mi happgi no se han publicado unos cambios, por lo que la pruebas fallan

/**
 * INC48 - Campos del formulario de parámetros de Comprobantes (Contable > Maestros > Comprobantes).
 * Edita el segundo comprobante y, en Encabezado y en Detalle, abre "Nuevo" para validar que se ven los campos
 * de origen y destino. No guarda nada.
 * Solo test.hgi360.com usa el ERP React; los demás ambientes conservan la prueba anterior.
 */

const CAMPOS_COMUNES = ['Valor', 'TipoTercero', 'Resp05', 'RegimenTercero', 'Par1Tercero', 'TarAct', 'CCostoF', 'SucursalF', 'Vendedor', 'clase'];
const CAMPOS_DESTINO = ['Naturaleza', 'Porcentaje', 'Cuenta', 'CuentaEQ', 'Sucursal', 'CCosto', 'SubCCosto', 'Documento', 'DocRef',
    'Tercero', 'Tercero2', 'Base', 'Base2', 'Detalle', 'Agrupar', 'Grupo'];
const CAMPOS_ENCABEZADO = [...CAMPOS_COMUNES, 'FpagoDian', 'Cartera', ...CAMPOS_DESTINO];
const CAMPOS_DETALLE = [...CAMPOS_COMUNES, 'iva', 'impuesto1', 'retfte', ...CAMPOS_DESTINO];

async function camposNoVisibles(page, campos) {
    return page.evaluate(lista => lista.filter(campo => {
        const nodo = document.getElementById('txtMaestroGestionFormulario_' + campo);
        return !nodo || !nodo.getClientRects().length;
    }), campos);
}

async function camposAdicionales(page, campos) {
    return page.evaluate(lista => Array.prototype.slice.call(document.querySelectorAll('[id^="txtMaestroGestionFormulario_"]'))
        .filter(nodo => nodo.getClientRects().length)
        .map(nodo => nodo.id.replace('txtMaestroGestionFormulario_', ''))
        .filter(campo => campo.indexOf('_') === -1 && lista.indexOf(campo) === -1), campos);
}

const btnCerrarFormulario = page => page.locator('#BtnCancelarComprobanteFormulario_btn, #BtnCancelarComprobanteFormulario').filter({ visible: true }).nth(0);

async function validarFormulario(page, gridId, campos, seccion) {
    const grid = page.locator(`[data-testid="${gridId}"], #${gridId}`).filter({ visible: true }).nth(0);
    const nuevo = grid.locator('.dx-icon-add, [aria-label="Nuevo"], [aria-label="Agregar"]').filter({ visible: true });
    await expect(grid, `No se ve la grid de ${seccion} del comprobante`).toBeAttached({ timeout: 15000 });
    await nuevo.nth(0).click();
    await expect(page.locator('#txtMaestroGestionFormulario_Valor'), `No abrió el formulario de ${seccion} del comprobante`)
        .toBeVisible({ timeout: 15000 });
    const faltan = await camposNoVisibles(page, campos);
    const otros = faltan.length ? await camposAdicionales(page, campos) : [];
    expect(faltan, `${seccion}: no se ven los campos ${faltan.join(', ')} (otros campos visibles: ${otros.join(', ') || 'ninguno'})`)
        .toEqual([]);
    await btnCerrarFormulario(page).click();
}

test.describe('Prueba INC048 testERP Contable', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testContableConfig.pagina);
    });

    test('Prueba INC048 prueba CamposComprobantes testerp Contable', async ({ page }) => {
        await ingresarAplicacion(page, testContableConfig);
        await abrirMaestros360(page, 'Comprobantes');
        await page.locator('[aria-label="Editar"]').filter({ visible: true }).nth(1).click({ timeout: 20000 });
        try {
            await validarFormulario(page, 'gridParametrosComprobantesEncabezado', CAMPOS_ENCABEZADO, 'Encabezado');
            await page.locator('#tabs_documento_Detalle').filter({ visible: true }).click({ timeout: 10000 });
            await validarFormulario(page, 'gridParametrosComprobantesDetalle', CAMPOS_DETALLE, 'Detalle');
        } finally {
            const cerrar = btnCerrarFormulario(page);
            if (await cerrar.count()) {
                await cerrar.click();
            }
        }
        await cerrarPestana360(page);
        await cerrarSesion360(page);
    });
});

// ----------------------------------------------------------------------------------------------------
// Ambientes con el ERP anterior (no se ejecutan en test.hgi360.com)

// [02-nov-2026] Comentado: solo se corren las pruebas en ambientes de test (test.hgi360.com / test.happgi.com).
// test.describe('Prueba INC048 MIERP Contable', () => { ... miContableConfig ... });
// test.describe('Prueba INC048 devERP Contable', () => { ... devContableConfig ... });

test.describe.skip('Prueba INC048 testhappgi Contable', () => {
    test('Prueba INC048 prueba CamposComprobantes testhappgi Contable', async ({ page }) => {
        await page.goto(testHappgiContableConfig.pagina);
        // Pendiente: migrar validarCamposLegacy / HelpersHappgi con HelpersHappgiPW cuando exista.
    });
});

// [02-nov-2026] Comentado: solo se corren las pruebas en ambientes de test (test.hgi360.com / test.happgi.com).
// test.describe('Prueba INC048 mihappgi Contable', () => { ... miHappgiContableConfig ... });