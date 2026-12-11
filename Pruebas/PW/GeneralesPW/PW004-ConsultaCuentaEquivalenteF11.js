import { test, expect } from '@playwright/test';
import {
    abrirHerramientas360,
    abrirMaestros360,
    btnConfirmarDialogo,
    cerrarPestana360,
    cerrarSesion360,
    escribir,
    esVisible,
    ingresarAplicacion
} from '../../../Funciones/HelpersHgi360PW.js';
import { testContableConfig } from '../../../ParametrosPruebas/ParametrosPruebas.js';

// Herramientas > Parámetros + Maestros > Plan de Cuentas (test.hgi360.com, AutContable):
// deja el modo contable en Mixto, edita la cuenta 11050501 y con F11 en CuentaEQ abre el maestro
// de la cuenta equivalente (NIIF si el modo actual es PCGA, o PCGA si el modo es NIIF).
//
// Selectores validados el 23-nov-2026. La grabación buscaba el título "Maestro de Cuenta NIIF/PCGA";
// el popup de F11 (.consulta-maestro-f11-popup) muestra "Plan Contable NIIF" / "Plan Contable PCGA".
const CUENTA = '11050501';
const RADIO_MODO = '#TxtPrm_General_IntModoGral .dx-radiobutton';
const GRID = '[data-testid="gridPlanContable"], #PnlGridPlanContable';
const CAMPO_CUENTA_EQ = '#TxtPlancontable_CuentaEQ .dx-lookup-field';
const POPUP_F11 = '.consulta-maestro-f11-popup';

/** Si el modo no es Mixto, lo selecciona, guarda y acepta la confirmación. */
async function asegurarModoMixto(page) {
    await abrirHerramientas360(page, 'Parámetros');
    await page.locator('#BtnEditar_btn').filter({ hasText: 'Editar' }).filter({ visible: true }).first().click();
    await expect(page.locator(RADIO_MODO).first(), 'No aparecieron los radios de modo contable').toBeVisible({ timeout: 15000 });

    const mixto = page.locator(RADIO_MODO).filter({ hasText: 'Mixto' }).first();
    const yaMixto = await mixto.evaluate(el => el.className.includes('dx-radiobutton-checked'));
    if (!yaMixto) {
        await mixto.click();
        await page.locator('#BtnGuardar_btn').filter({ hasText: 'Guardar' }).filter({ visible: true }).first().click();
        await expect(btnConfirmarDialogo(page).first(), 'No apareció la confirmación al guardar Parámetros')
            .toBeVisible({ timeout: 15000 });
        await btnConfirmarDialogo(page).first().click();
    }
    await cerrarPestana360(page);
}

/**
 * Según el modo de la empresa: si el header dice "Modo: PCGA" la cuenta equivalente es NIIF;
 * si no, es PCGA. El título real del popup F11 es "Plan Contable …".
 */
async function tituloCuentaEquivalente(page) {
    const modoPcga = page.locator('header label').filter({ hasText: /Modo:\s*PCGA/i }).filter({ visible: true });
    if (await esVisible(modoPcga.first(), 3000)) {
        return 'Plan Contable NIIF';
    }
    return 'Plan Contable PCGA';
}

async function editarCuenta(page, codigo) {
    await abrirMaestros360(page, 'Plan de Cuentas');
    await expect(page.locator(`${GRID} .dx-datagrid-search-panel .dx-texteditor-input`).first(),
        'No apareció el buscador del Plan de Cuentas').toBeVisible({ timeout: 20000 });
    await escribir(page.locator(`${GRID} .dx-datagrid-search-panel .dx-texteditor-input`).first(), codigo);
    const fila = page.locator('tr.dx-data-row').filter({ hasText: codigo }).first();
    await expect(fila, `No se encontró la cuenta ${codigo} en el Plan de Cuentas`).toBeVisible({ timeout: 10000 });
    const editar = fila.locator('[aria-label="Editar"]');
    if (await esVisible(editar, 3000)) {
        await editar.click();
    } else {
        await fila.locator('.erp-grid-action-glyph').nth(1).click();
    }
    await expect(page.locator(CAMPO_CUENTA_EQ).first(), 'No se abrió el formulario de la cuenta (falta CuentaEQ)')
        .toBeVisible({ timeout: 15000 });
}

/** En CuentaEQ, F11 abre el maestro de la cuenta equivalente. Se reintenta si la tecla no llega. */
async function abrirConsultaF11(page) {
    const popup = page.locator(POPUP_F11).filter({ visible: true });
    await page.bringToFront();
    for (let intento = 0; intento < 3 && !await esVisible(popup); intento++) {
        const campo = page.locator(CAMPO_CUENTA_EQ).first();
        await campo.click();
        await campo.focus();
        await page.waitForTimeout(500);
        await page.keyboard.press('F11');
        await esVisible(popup, 5000);
    }
    await expect(popup.first(), 'F11 en CuentaEQ no abrió la consulta del maestro equivalente').toBeVisible();
    return popup.first();
}

async function ejecutarPrueba(page, config) {
    await ingresarAplicacion(page, config);
    await asegurarModoMixto(page);

    await editarCuenta(page, CUENTA);
    const tituloEsperado = await tituloCuentaEquivalente(page);
    const popup = await abrirConsultaF11(page);
    await expect(popup.locator('h2').filter({ hasText: tituloEsperado }).first(),
        `F11 no abrió "${tituloEsperado}" (título de la cuenta equivalente según el modo actual)`)
        .toBeVisible({ timeout: 10000 });

    // Cerrar primero el popup F11 (hay otro BtnCancelar detrás) y luego el formulario
    await popup.locator('#BtnCancelarPlanContable_btn').filter({ hasText: 'Cerrar' }).first().click();
    await expect(page.locator(POPUP_F11)).toHaveCount(0, { timeout: 10000 });
    await page.locator('#BtnCancelarPlanContable_btn').filter({ hasText: 'Cerrar' }).filter({ visible: true }).first().click();

    await cerrarPestana360(page);
    await cerrarSesion360(page);
}

test.describe('Prueba Consulta Cuenta Equivalente F11 - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testContableConfig.pagina);
    });

    test('F11 en CuentaEQ abre el Plan Contable equivalente - Test Hgi360', async ({ page }) => {
        await ejecutarPrueba(page, testContableConfig);
    });
});
