import { Selector } from 'testcafe';
import { abrirMovimientos360, cerrarPestana360, cerrarSesion360, elegirEnLookup360, ingresarAplicacion, limpiarCacheChromeTestCafe } from '../../../../../../Funciones/HelpersHgi360Web.js';
import { sinErrorContable360 } from '../../../../../../Funciones/HelpersMaestrosContable360Web.js';
import { testContableConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Contable > Movimientos > Utilidades > Presupuesto. Grabado en vivo el 13-dic-2026 (empresa 8902).
 * Configuración: crea el presupuesto de la cuenta 1110 - BANCOS (Todos/Todos/Todos) por 1.200.000 repartido
 * con ÷12, lo edita a 2.400.000 y lo elimina. Mensajes: "Registro creado/actualizado/eliminado correctamente"
 * (.erp-toast__description); confirmación de eliminar .swal2-confirm ("¿Deseas eliminar el registro 1110?").
 * Análisis: elige la cuenta 1105 - CAJA, Consultar y valida que el indicador Presupuesto traiga valor.
 */
const CUENTA = '1110';
const CUENTA_TEXTO = '1110 - BANCOS';
const CUENTA_ANALISIS = '1105 - CAJA';

const popup = Selector('.dx-overlay-content').withText('Valores por periodo').filterVisible();
const filaCuenta = Selector('#presConGridConfig tr.dx-data-row').withText(new RegExp(`^\\s*${CUENTA}\\s*\\(Todos\\)`)).filterVisible();
const toast = texto => Selector('.erp-toast__description').withText(texto);

async function refrescar(t) {
    await t.click('#BtnRefreshPresupuesto').wait(2000);
}

async function eliminar(t) {
    await t
        .click(filaCuenta.nth(0).find('[aria-label="Eliminar"]'))
        .click(Selector('.swal2-popup button.swal2-confirm').filterVisible())
        .expect(toast(/eliminado correctamente/i).with({ timeout: 10000 }).exists).ok('No eliminó el presupuesto');
    await refrescar(t);
    await t.expect(filaCuenta.exists).notOk(`La cuenta ${CUENTA} sigue en el presupuesto`, { timeout: 10000 });
}

async function llenarTotal(t, total, mes) {
    await t
        .typeText(popup.find('#presCon_total input.dx-texteditor-input'), String(total), { replace: true })
        .click(popup.find('#presCon_distribuirTotal'))
        .expect(popup.find('.dx-numberbox input.dx-texteditor-input').nth(1).value).eql(mes, 'No repartió el total en los 12 meses');
}

async function guardar(t, mensaje) {
    await t
        .click(popup.find('[aria-label="Guardar (Ctrl + G)"]'))
        .expect(toast(mensaje).with({ timeout: 10000 }).exists).ok(`No salió "${mensaje}"`);
}

async function probar(t) {
    await abrirMovimientos360(t, 'Presupuesto');
    await t.expect(Selector('#BtnNuevoPresupuesto').with({ timeout: 20000 }).visible).ok('No cargó Presupuesto');
    if (await filaCuenta.with({ timeout: 3000 }).exists) await eliminar(t);

    // Crear
    await t
        .click('#BtnNuevoPresupuesto')
        .expect(popup.with({ timeout: 10000 }).exists).ok('No abrió el formulario de presupuesto');
    await elegirEnLookup360(t, '#presCon_cuentaNiif', CUENTA_TEXTO, CUENTA);
    await llenarTotal(t, 1200000, '100.000,00');
    await guardar(t, /creado correctamente/i);
    await refrescar(t);
    await t.expect(filaCuenta.nth(0).innerText).contains('1.200.000,00', 'No aparece el presupuesto creado');

    // Editar
    await t
        .click(filaCuenta.nth(0).find('[aria-label="Editar"]'))
        .expect(popup.with({ timeout: 10000 }).exists).ok('No abrió la edición del presupuesto');
    await llenarTotal(t, 2400000, '200.000,00');
    await guardar(t, /actualizado correctamente/i);
    await refrescar(t);
    await t.expect(filaCuenta.nth(0).innerText).contains('2.400.000,00', 'No quedó editado el presupuesto');

    // Eliminar
    await eliminar(t);

    // Análisis
    const lista = Selector('.dx-overlay-content').filterVisible();
    await t
        .click('#li_PresCon_Analisis')
        .click('#presCon_cuentas .dx-texteditor-input')
        .click(lista.find('.dx-list-item').withText(CUENTA_ANALISIS))
        .click(lista.find('*').withExactText('Aceptar'))
        .click('#presCon_btnConsultar')
        .expect(Selector('#presCon_k1').innerText).notMatch(/^\s*—?\s*$/, 'El análisis no trajo el valor presupuestado', { timeout: 15000 });
    await sinErrorContable360(t, 'Análisis de presupuesto');
    await cerrarPestana360(t);
}

fixture `Prueba PRESUPUESTO - Test Hgi360`
    .page(testContableConfig.pagina)
    .afterEach(async t => {
        await limpiarCacheChromeTestCafe(t);
    });

test('Prueba PRESUPUESTO Test Hgi360 contable - Test Hgi360', async t => {
    await ingresarAplicacion(t, testContableConfig);
    await probar(t);
    await cerrarSesion360(t);
});
