import { ClientFunction, Selector } from 'testcafe';
import {
    abrirMovimientos360,
    accionFilaGrid360,
    buscarEnGrid360,
    cerrarPestana360,
    cerrarSesion360,
    filaGrid360,
    ingresarAplicacion,
    limpiarCacheChromeTestCafe
} from '../../../../../../Funciones/HelpersHgi360Web.js';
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
const VALOR_MES_INICIAL = 1000; // 12000 / 12
const GRID = 'presConGridConfig';

const btnConfirmar = Selector('button.swal2-confirm, button').withText(/^(Aceptar|Eliminar|Sí|Si)$/i).filterVisible();
const esqueleto = Selector('.erp-page-skeleton-toolbar').filterVisible();
const btnNuevo = Selector('#BtnNuevoPresupuesto').filterVisible();
const campoCuenta = Selector('#presCon_cuenta .dx-lookup-field').filterVisible();
const inputTotal = Selector('#presCon_total .dx-texteditor-input').filterVisible();
const btnDistribuir = Selector('#presCon_distribuirTotal').filterVisible();
const popupForm = Selector('.dx-popup-wrapper .dx-overlay-content, .dx-overlay-content[aria-label="Edit form"]').filterVisible();
const btnGuardarPopup = popupForm.find('.dx-button[aria-label="Guardar"], [role="button"][aria-label="Guardar"], span').withText('Guardar').filterVisible();

const aNumero = texto => Number(String(texto || '0').replace(/[^\d,.-]/g, '').replace(/\./g, '').replace(',', '.')) || 0;

/** Cuántos inputs visibles del popup tienen exactamente el valor numérico indicado (p. ej. meses). */
const contarInputsConValor = ClientFunction(esperado => {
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
            return Math.abs(norm(el.value) - esperado) < 0.01;
        }).length;
});

async function aceptarSiExiste(t, timeout = 3000) {
    if (await btnConfirmar.with({ timeout }).exists) {
        await t.click(btnConfirmar.nth(0)).wait(1000);
    }
}

async function abrirPresupuesto(t) {
    await abrirMovimientos360(t, 'Presupuesto');
    await t
        .expect(esqueleto.exists).notOk({ timeout: 25000 })
        .expect(btnNuevo.with({ timeout: 20000 }).visible)
        .ok('No apareció BtnNuevoPresupuesto en Movimientos > Presupuesto');
}

async function elegirCuentaPresupuesto(t) {
    // El panel del plan de cuentas se porta fuera del combobox; el Buscar está en el overlay con Cancelar.
    // No usar filtrarPor genérico: el formulario Nuevo también es overlay y escribiría en Total.
    await t
        .expect(campoCuenta.with({ timeout: 15000 }).visible).ok('No está el lookup de cuenta')
        .click(campoCuenta)
        .wait(1000);

    const panelLookup = Selector('.dx-overlay-content').filterVisible()
        .filter(nodo => (nodo.innerText || '').indexOf('Cancelar') !== -1);
    const buscarCuenta = panelLookup.find('.dx-texteditor-input').filterVisible();
    await t
        .expect(panelLookup.with({ timeout: 10000 }).visible).ok('No se abrió el panel del lookup Cuenta')
        .expect(buscarCuenta.with({ timeout: 10000 }).visible).ok('No está el Buscar del lookup Cuenta')
        .typeText(buscarCuenta.nth(0), CUENTA, { replace: true })
        .wait(2500);

    const cargando = panelLookup.find('*').withText('Cargando...');
    if (await cargando.with({ timeout: 1500 }).exists) {
        await t.expect(cargando.exists).notOk({ timeout: 15000 });
    }

    const item = panelLookup.find('.dx-list-item').withText(CUENTA);
    await t
        .expect(item.with({ timeout: 15000 }).exists).ok(`No apareció la cuenta ${CUENTA} / ${CUENTA_TEXTO}`)
        .click(item.nth(0))
        .wait(800);

    if (!(await campoCuenta.innerText).includes(CUENTA)) {
        await t.doubleClick(item.nth(0)).wait(500);
    }
    if (!(await campoCuenta.innerText).includes(CUENTA)) {
        await t
            .click(buscarCuenta.nth(0))
            .pressKey('down')
            .pressKey('enter')
            .wait(800);
    }

    await t.expect(campoCuenta.withText(CUENTA).exists)
        .ok(`No quedó seleccionada la cuenta ${CUENTA}`, { timeout: 10000 });
}

async function escribirTotalYDistribuir(t, total) {
    await t
        .expect(inputTotal.with({ timeout: 10000 }).visible).ok('No está #presCon_total')
        .click(inputTotal)
        .pressKey('ctrl+a')
        .pressKey('backspace')
        .typeText(inputTotal, String(total), { replace: true })
        .pressKey('enter')
        .wait(1000);
    if (await btnDistribuir.exists) {
        await t.click(btnDistribuir).wait(1500);
    } else {
        await t.pressKey('enter').wait(1000);
    }
}

async function validarMeses(t, valorMes, momento) {
    const cantidad = await contarInputsConValor(valorMes);
    await t.expect(cantidad).gte(12, `${momento}: se esperaban 12 meses en ${valorMes}, hay ${cantidad}`);
    const total = aNumero(await inputTotal.nth(0).value);
    await t.expect(total).eql(valorMes * 12, `${momento}: el total no quedó en ${valorMes * 12}`);
}

async function guardarFormulario(t) {
    await t
        .expect(btnGuardarPopup.with({ timeout: 10000 }).visible).ok('No está Guardar del presupuesto')
        .click(btnGuardarPopup.nth(0))
        .wait(2500);
    await aceptarSiExiste(t, 2000);

    const aviso = popupForm.find('[role="alert"]').filterVisible();
    if (await aviso.with({ timeout: 1500 }).exists) {
        const texto = (await aviso.nth(0).innerText).replace(/\s+/g, ' ').trim();
        await t.expect(false).ok(`No se pudo guardar el presupuesto: ${texto}`);
    }

    await t.expect(campoCuenta.exists).notOk('El formulario de presupuesto no se cerró al guardar', { timeout: 15000 });
}

async function abrirNuevoPresupuesto(t) {
    await t.click(btnNuevo.find('.dx-icon.dx-icon-add, .dx-button-content').nth(0)).wait(1500);
    if (!(await campoCuenta.with({ timeout: 3000 }).exists)) {
        await t.click(btnNuevo.nth(0)).wait(1500);
    }
    await t.expect(campoCuenta.with({ timeout: 15000 }).visible).ok('No se abrió el formulario Nuevo Presupuesto');
}

async function eliminarPresupuestoSiExiste(t) {
    await buscarEnGrid360(t, GRID, CUENTA);
    if (await filaGrid360(GRID, CUENTA).with({ timeout: 5000 }).exists) {
        await accionFilaGrid360(t, GRID, CUENTA, 'Eliminar');
        await aceptarSiExiste(t, 10000);
        await t.wait(2000);
        await buscarEnGrid360(t, GRID, CUENTA);
        await t.expect(filaGrid360(GRID, CUENTA).exists)
            .notOk(`No se eliminó el presupuesto de la cuenta ${CUENTA}`, { timeout: 15000 });
    }
}

async function editarPresupuesto(t) {
    await buscarEnGrid360(t, GRID, CUENTA);
    await t.expect(filaGrid360(GRID, CUENTA).with({ timeout: 15000 }).exists)
        .ok(`No está el presupuesto de la cuenta ${CUENTA} en el grid`);
    // Preferir Editar; si no, Ver
    const fila = filaGrid360(GRID, CUENTA);
    const editar = fila.find('[aria-label="Editar"], [data-tooltip="Editar"]');
    const ver = fila.find('[aria-label="Ver"], [data-tooltip="Ver"]');
    if (await editar.exists) {
        await t.click(editar.nth(0)).wait(2000);
    } else if (await ver.exists) {
        await t.click(ver.nth(0)).wait(2000);
    } else {
        await accionFilaGrid360(t, GRID, CUENTA, 'Editar');
        await t.wait(2000);
    }
    await t.expect(inputTotal.with({ timeout: 15000 }).visible).ok('No se abrió el presupuesto para editar');
}

async function validarAnalisis(t) {
    await t
        .click(Selector('#li_PresCon_Analisis').filterVisible())
        .wait(1500)
        .expect(Selector('#presCon_btnConsultar').with({ timeout: 15000 }).exists)
        .ok('No cargó la pestaña Análisis');

    await t.click('#presCon_cuentas .dx-dropdowneditor-icon').wait(1000);
    const todos = Selector('.dx-overlay-content').filterVisible().find('span, div, .dx-item-content').withText(/^\s*Todos\s*$/);
    if (await todos.with({ timeout: 5000 }).exists) {
        await t.click(todos.nth(0)).wait(500);
    } else {
        // TagBox: a veces "Todos" está como checkbox/item
        const todosAlt = Selector('.dx-overlay-content').filterVisible().find('*').withText('Todos');
        if (await todosAlt.exists) await t.click(todosAlt.nth(0)).wait(500);
    }

    await t
        .click(Selector('#presCon_btnConsultar span').withText('Consultar').filterVisible())
        .wait(3000);

    await t
        .expect(Selector('#presCon_k1').filterVisible().exists).ok('No visible KPI #presCon_k1')
        .expect(Selector('#presCon_k2').filterVisible().exists).ok('No visible KPI #presCon_k2')
        .expect(Selector('#presCon_k3').filterVisible().exists).ok('No visible KPI #presCon_k3')
        .expect(Selector('#presCon_k4').filterVisible().exists).ok('No visible KPI #presCon_k4');

    await t
        .expect(Selector('#presCon_chartBar svg, #presCon_chartBar canvas').filterVisible().exists)
        .ok('No se renderizó el gráfico de barras (#presCon_chartBar)');

    await t
        .click(Selector('#presCon_chartTab_desv_link').filterVisible())
        .wait(1500)
        .expect(Selector('#presCon_chartVar svg, #presCon_chartVar canvas, #presCon_chartVar path').exists)
        .ok('No se renderizó el gráfico de desviación (#presCon_chartVar)');

    const analisis = Selector('#tabs_PresCon_content_Analisis, #PresupuestoConConsultaController').filterVisible();
    await t
        .expect(analisis.find('td').withText('T1').exists).ok('No está T1 en Análisis')
        .expect(analisis.find('td').withText('T2').exists).ok('No está T2 en Análisis')
        .expect(analisis.find('td').withText('T3').exists).ok('No está T3 en Análisis')
        .expect(analisis.find('td').withText('T4').exists).ok('No está T4 en Análisis');

    await t.click(Selector('#tabs_PresCon_content_Analisis span').withText('Limpiar').filterVisible()).wait(1000);
}

async function ejecutarPruebaPresupuesto(t, config) {
    await ingresarAplicacion(t, config);
    await abrirPresupuesto(t);

    // Limpieza previa por si quedó un presupuesto de la cuenta
    await eliminarPresupuestoSiExiste(t);

    // 1. Crear
    await abrirNuevoPresupuesto(t);
    await elegirCuentaPresupuesto(t);
    await escribirTotalYDistribuir(t, TOTAL_INICIAL);
    await validarMeses(t, VALOR_MES_INICIAL, 'Al crear');
    await guardarFormulario(t);

    let eliminado = false;
    try {
        // 2. Editar total
        await editarPresupuesto(t);
        await escribirTotalYDistribuir(t, TOTAL_EDITADO);
        await validarMeses(t, TOTAL_EDITADO / 12, 'Al editar');
        await guardarFormulario(t);

        await buscarEnGrid360(t, GRID, CUENTA);
        await t.expect(filaGrid360(GRID, CUENTA).find('td').withText(/1\.200\.000/).with({ timeout: 15000 }).exists)
            .ok('No quedó el total editado 1.200.000 en el grid');

        // 3. Eliminar
        await eliminarPresupuestoSiExiste(t);
        eliminado = true;

        // 4. Análisis
        await validarAnalisis(t);
        await t.click(Selector('#li_PresCon_Configuracion').filterVisible()).wait(500);
    } finally {
        if (!eliminado) {
            try {
                if (await campoCuenta.exists) {
                    await t.pressKey('esc').wait(500);
                }
                await t.click(Selector('#li_PresCon_Configuracion').filterVisible()).wait(500);
                await eliminarPresupuestoSiExiste(t);
            } catch (e) {
                // se deja el error original
            }
        }
    }

    await cerrarPestana360(t);
    await aceptarSiExiste(t, 2000);
    await cerrarSesion360(t);
}

fixture `Prueba Presupuesto Contable - Test Hgi360`
    .page(testContableConfig.pagina)
    .afterEach(async t => {
        await limpiarCacheChromeTestCafe(t);
    });

test('Presupuesto Contable - crear, editar, eliminar y análisis - Test Hgi360', async t => {
    await ejecutarPruebaPresupuesto(t, testContableConfig);
});
