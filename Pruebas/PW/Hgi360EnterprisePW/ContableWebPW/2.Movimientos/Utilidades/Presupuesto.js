import { test, expect } from '@playwright/test';
import {
    abrirMovimientos360,
    accionFilaGrid360,
    buscarEnGrid360,
    btnConfirmarDialogo,
    cerrarPestana360,
    cerrarSesion360,
    escribir,
    existe,
    filaGrid360,
    ingresarAplicacion
} from '../../../../../../Funciones/HelpersHgi360PW.js';
import { testContableConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Contable > Movimientos > Presupuesto (test.hgi360.com, AutContable).
 * [11-dic-2026] CRUD en Configuración + validación básica de Análisis.
 * Selectores estables: #BtnNuevoPresupuesto, #presCon_cuenta, #presCon_total,
 * #presCon_distribuirTotal, #presConGridConfig, #li_PresCon_Analisis, #presCon_k1..k4.
 * No se usan ids dinámicos dx-*.
 */

const CUENTA = '11050501';
const CUENTA_TEXTO = '11050501 - CAJA GENERAL';
const TOTAL_INICIAL = 12000;
const TOTAL_EDITADO = 1200000;
const VALOR_MES_INICIAL = 1000;
const GRID = 'presConGridConfig';

const btnNuevo = page => page.locator('#BtnNuevoPresupuesto').filter({ visible: true });
const campoCuenta = page => page.locator('#presCon_cuenta .dx-lookup-field').filter({ visible: true });
const inputTotal = page => page.locator('#presCon_total .dx-texteditor-input').filter({ visible: true });
const btnDistribuir = page => page.locator('#presCon_distribuirTotal').filter({ visible: true });
const popupForm = page => page.locator(
    '.dx-popup-wrapper .dx-overlay-content, .dx-overlay-content[aria-label="Edit form"]'
).filter({ visible: true });
const btnGuardarPopup = page => popupForm(page).locator(
    '.dx-button[aria-label="Guardar"], [role="button"][aria-label="Guardar"], span'
).filter({ hasText: 'Guardar', visible: true });

const aNumero = texto => Number(String(texto || '0').replace(/[^\d,.-]/g, '').replace(/\./g, '').replace(',', '.')) || 0;

async function contarInputsConValor(page, esperado) {
    return page.evaluate(valor => {
        const norm = v => {
            const n = Number(String(v || '0').replace(/[^\d,.-]/g, '').replace(/\./g, '').replace(',', '.'));
            return Number.isFinite(n) ? n : 0;
        };
        const raiz = document.querySelector('.dx-popup-wrapper .dx-overlay-content, .dx-overlay-content[aria-label="Edit form"]')
            || document;
        return Array.from(raiz.querySelectorAll('.dx-texteditor-input'))
            .filter(el => el.offsetWidth || el.offsetHeight)
            .filter(el => {
                if (el.closest('#presCon_total')) return false;
                return Math.abs(norm(el.value) - valor) < 0.01;
            }).length;
    }, esperado);
}

async function aceptarSiExiste(page, timeout = 3000) {
    const conf = page.locator('button.swal2-confirm, button').filter({ hasText: /^(Aceptar|Eliminar|Sí|Si)$/i, visible: true });
    if (await existe(conf, timeout) || await existe(btnConfirmarDialogo(page), timeout)) {
        const btn = await conf.count() ? conf.first() : btnConfirmarDialogo(page).first();
        await btn.click();
        await page.waitForTimeout(1000);
    }
}

async function abrirPresupuesto(page) {
    await abrirMovimientos360(page, 'Presupuesto');
    await expect(page.locator('.erp-page-skeleton-toolbar').filter({ visible: true })).toHaveCount(0, { timeout: 25000 });
    await expect(btnNuevo(page).first(), 'No apareció BtnNuevoPresupuesto en Movimientos > Presupuesto')
        .toBeVisible({ timeout: 20000 });
}

async function elegirCuentaPresupuesto(page) {
    await expect(campoCuenta(page).first(), 'No está el lookup de cuenta').toBeVisible({ timeout: 15000 });
    // El panel del plan de cuentas se renderiza fuera del combobox (portal).
    await campoCuenta(page).first().click();

    const panelLookup = page.locator('.dx-overlay-content, [role="dialog"]').filter({ visible: true })
        .filter({ has: page.getByRole('button', { name: 'Cancelar' }) });
    await expect(panelLookup.first(), 'No se abrió el panel del lookup Cuenta').toBeVisible({ timeout: 10000 });

    const buscarCuenta = panelLookup.locator('.dx-texteditor-input').filter({ visible: true }).first();
    await expect(buscarCuenta, 'No está el Buscar del lookup Cuenta').toBeVisible({ timeout: 10000 });
    await escribir(buscarCuenta, CUENTA);
    await page.waitForTimeout(2500);
    await panelLookup.getByText('Cargando...').waitFor({ state: 'hidden', timeout: 15000 }).catch(() => undefined);

    // Click en el ítem de lista (no un div padre genérico): si no queda, Enter sobre el filtro.
    const item = panelLookup.locator('.dx-list-item').filter({ hasText: new RegExp(CUENTA) });
    await expect(item.first(), `No apareció la cuenta ${CUENTA} / ${CUENTA_TEXTO}`).toBeVisible({ timeout: 15000 });
    await item.first().click();
    await page.waitForTimeout(800);

    if (!(await campoCuenta(page).first().innerText()).includes(CUENTA)) {
        await item.first().dblclick().catch(() => undefined);
        await page.waitForTimeout(500);
    }
    if (!(await campoCuenta(page).first().innerText()).includes(CUENTA)) {
        await buscarCuenta.click();
        await page.keyboard.press('ArrowDown');
        await page.keyboard.press('Enter');
        await page.waitForTimeout(800);
    }

    await expect(campoCuenta(page).first(), `No quedó seleccionada la cuenta ${CUENTA}`)
        .toContainText(CUENTA, { timeout: 10000 });
}

async function escribirTotalYDistribuir(page, total) {
    await expect(inputTotal(page).first(), 'No está #presCon_total').toBeVisible({ timeout: 10000 });
    await inputTotal(page).first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');
    await escribir(inputTotal(page), String(total));
    await page.keyboard.press('Enter');
    await page.waitForTimeout(1000);
    if (await btnDistribuir(page).count()) {
        await btnDistribuir(page).first().click();
        await page.waitForTimeout(1500);
    } else {
        await page.keyboard.press('Enter');
        await page.waitForTimeout(1000);
    }
}

async function validarMeses(page, valorMes, momento) {
    await expect.poll(() => contarInputsConValor(page, valorMes),
        { message: `${momento}: se esperaban 12 meses en ${valorMes}`, timeout: 10000 }).toBeGreaterThanOrEqual(12);
    const total = aNumero(await inputTotal(page).first().inputValue());
    expect(total, `${momento}: el total no quedó en ${valorMes * 12}`).toBe(valorMes * 12);
}

async function guardarFormulario(page) {
    await expect(btnGuardarPopup(page).first(), 'No está Guardar del presupuesto').toBeVisible({ timeout: 10000 });
    await btnGuardarPopup(page).first().click();
    await page.waitForTimeout(2500);
    await aceptarSiExiste(page, 2000);

    const aviso = popupForm(page).locator('[role="alert"], .dx-invalid-message, .dx-overlay-wrapper .dx-invalid-message')
        .filter({ visible: true });
    if (await existe(aviso, 1500)) {
        const texto = (await aviso.first().innerText()).replace(/\s+/g, ' ').trim();
        expect(false, `No se pudo guardar el presupuesto: ${texto}`).toBeTruthy();
    }

    await expect(campoCuenta(page), 'El formulario de presupuesto no se cerró al guardar')
        .toHaveCount(0, { timeout: 15000 });
}

async function abrirNuevoPresupuesto(page) {
    const icono = btnNuevo(page).locator('.dx-icon.dx-icon-add, .dx-button-content');
    if (await icono.count()) {
        await icono.first().click();
    } else {
        await btnNuevo(page).first().click();
    }
    await page.waitForTimeout(1500);
    if (!(await existe(campoCuenta(page), 3000))) {
        await btnNuevo(page).first().click();
        await page.waitForTimeout(1500);
    }
    await expect(campoCuenta(page).first(), 'No se abrió el formulario Nuevo Presupuesto')
        .toBeVisible({ timeout: 15000 });
}

async function eliminarPresupuestoSiExiste(page) {
    await buscarEnGrid360(page, GRID, CUENTA);
    if (await existe(filaGrid360(page, GRID, CUENTA), 5000)) {
        await accionFilaGrid360(page, GRID, CUENTA, 'Eliminar');
        await aceptarSiExiste(page, 10000);
        await page.waitForTimeout(2000);
        await buscarEnGrid360(page, GRID, CUENTA);
        await expect(filaGrid360(page, GRID, CUENTA), `No se eliminó el presupuesto de la cuenta ${CUENTA}`)
            .toHaveCount(0, { timeout: 15000 });
    }
}

async function editarPresupuesto(page) {
    await buscarEnGrid360(page, GRID, CUENTA);
    await expect(filaGrid360(page, GRID, CUENTA).first(), `No está el presupuesto de la cuenta ${CUENTA} en el grid`)
        .toBeAttached({ timeout: 15000 });
    const fila = filaGrid360(page, GRID, CUENTA);
    const editar = fila.locator('[aria-label="Editar"], [data-tooltip="Editar"]');
    const ver = fila.locator('[aria-label="Ver"], [data-tooltip="Ver"]');
    if (await editar.count()) {
        await editar.first().click();
    } else if (await ver.count()) {
        await ver.first().click();
    } else {
        await accionFilaGrid360(page, GRID, CUENTA, 'Editar');
    }
    await page.waitForTimeout(2000);
    await expect(inputTotal(page).first(), 'No se abrió el presupuesto para editar').toBeVisible({ timeout: 15000 });
}

async function validarAnalisis(page) {
    await page.locator('#li_PresCon_Analisis').filter({ visible: true }).click();
    await page.waitForTimeout(1500);
    await expect(page.locator('#presCon_btnConsultar').first(), 'No cargó la pestaña Análisis')
        .toBeAttached({ timeout: 15000 });

    await page.locator('#presCon_cuentas .dx-dropdowneditor-icon').click();
    await page.waitForTimeout(1000);
    const todos = page.locator('.dx-overlay-content').filter({ visible: true })
        .locator('span, div, .dx-item-content').filter({ hasText: /^\s*Todos\s*$/ });
    if (await existe(todos, 5000)) {
        await todos.first().click();
        await page.waitForTimeout(500);
    } else {
        const todosAlt = page.locator('.dx-overlay-content').filter({ visible: true }).locator('*').filter({ hasText: 'Todos' });
        if (await todosAlt.count()) {
            await todosAlt.first().click();
            await page.waitForTimeout(500);
        }
    }

    await page.locator('#presCon_btnConsultar span').filter({ hasText: 'Consultar', visible: true }).first().click();
    await page.waitForTimeout(3000);

    await expect(page.locator('#presCon_k1').filter({ visible: true }).first(), 'No visible KPI #presCon_k1').toBeVisible();
    await expect(page.locator('#presCon_k2').filter({ visible: true }).first(), 'No visible KPI #presCon_k2').toBeVisible();
    await expect(page.locator('#presCon_k3').filter({ visible: true }).first(), 'No visible KPI #presCon_k3').toBeVisible();
    await expect(page.locator('#presCon_k4').filter({ visible: true }).first(), 'No visible KPI #presCon_k4').toBeVisible();

    await expect(page.locator('#presCon_chartBar svg, #presCon_chartBar canvas').filter({ visible: true }).first(),
        'No se renderizó el gráfico de barras (#presCon_chartBar)').toBeVisible();

    await page.locator('#presCon_chartTab_desv_link').filter({ visible: true }).click();
    await page.waitForTimeout(1500);
    await expect(page.locator('#presCon_chartVar svg, #presCon_chartVar canvas, #presCon_chartVar path').first(),
        'No se renderizó el gráfico de desviación (#presCon_chartVar)').toBeAttached();

    const analisis = page.locator('#tabs_PresCon_content_Analisis, #PresupuestoConConsultaController').filter({ visible: true });
    await expect(analisis.locator('td').filter({ hasText: 'T1' }).first(), 'No está T1 en Análisis').toBeAttached();
    await expect(analisis.locator('td').filter({ hasText: 'T2' }).first(), 'No está T2 en Análisis').toBeAttached();
    await expect(analisis.locator('td').filter({ hasText: 'T3' }).first(), 'No está T3 en Análisis').toBeAttached();
    await expect(analisis.locator('td').filter({ hasText: 'T4' }).first(), 'No está T4 en Análisis').toBeAttached();

    await page.locator('#tabs_PresCon_content_Analisis span').filter({ hasText: 'Limpiar', visible: true }).first().click();
    await page.waitForTimeout(1000);
}

async function ejecutarPruebaPresupuesto(page, config) {
    await ingresarAplicacion(page, config);
    await abrirPresupuesto(page);
    await eliminarPresupuestoSiExiste(page);

    await abrirNuevoPresupuesto(page);
    await elegirCuentaPresupuesto(page);
    await escribirTotalYDistribuir(page, TOTAL_INICIAL);
    await validarMeses(page, VALOR_MES_INICIAL, 'Al crear');
    await guardarFormulario(page);

    let eliminado = false;
    try {
        await editarPresupuesto(page);
        await escribirTotalYDistribuir(page, TOTAL_EDITADO);
        await validarMeses(page, TOTAL_EDITADO / 12, 'Al editar');
        await guardarFormulario(page);

        await buscarEnGrid360(page, GRID, CUENTA);
        await expect(filaGrid360(page, GRID, CUENTA).locator('td').filter({ hasText: /1\.200\.000/ }).first(),
            'No quedó el total editado 1.200.000 en el grid').toBeAttached({ timeout: 15000 });

        await eliminarPresupuestoSiExiste(page);
        eliminado = true;

        await validarAnalisis(page);
        await page.locator('#li_PresCon_Configuracion').filter({ visible: true }).click();
        await page.waitForTimeout(500);
    } finally {
        if (!eliminado) {
            await (async () => {
                if (await existe(campoCuenta(page))) {
                    await page.keyboard.press('Escape');
                    await page.waitForTimeout(500);
                }
                await page.locator('#li_PresCon_Configuracion').filter({ visible: true }).click().catch(() => undefined);
                await eliminarPresupuestoSiExiste(page);
            })().catch(() => undefined);
        }
    }

    await cerrarPestana360(page);
    await aceptarSiExiste(page, 2000);
    await cerrarSesion360(page);
}

test.describe('Prueba Presupuesto Contable - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testContableConfig.pagina);
    });

    test('Presupuesto Contable - crear, editar, eliminar y análisis - Test Hgi360', async ({ page }) => {
        await ejecutarPruebaPresupuesto(page, testContableConfig);
    });
});
