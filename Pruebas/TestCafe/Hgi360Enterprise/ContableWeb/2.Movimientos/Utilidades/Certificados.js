import { Selector } from 'testcafe';
import {
    abrirMovimientos360,
    cerrarPestana360,
    cerrarSesion360,
    ingresarAplicacion,
    limpiarCacheChromeTestCafe
} from '../../../../../../Funciones/HelpersHgi360Web.js';
import { testContableConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Contable > Movimientos > Certificados (test.hgi360.com, AutContable).
 * [11-dic-2026] Consulta con filtros (vacío) y, con Todos, elimina un registro si hay filas.
 * Selectores estables: #txt_lista_CertificadosCon_Tercero/Cuenta, #BtnConsultarCertificadosCon,
 * #BtnEliminarCertificadosCon, #certificados-filtros, #PnlGestionCertificados.
 */

const TERCERO_FILTRO = '0 - GENERAL';
const CUENTA_FILTRO = '0 - Cuenta Inicial';

const btnConfirmar = Selector('button.swal2-confirm, button').withText(/^(Eliminar|Aceptar|Sí|Si)$/i).filterVisible();
const esqueleto = Selector('.erp-page-skeleton-toolbar').filterVisible();
const panel = Selector('#PnlGestionCertificados, #certificados-filtros').filterVisible();
const filtroTercero = Selector('#txt_lista_CertificadosCon_Tercero').filterVisible();
const filtroCuenta = Selector('#txt_lista_CertificadosCon_Cuenta').filterVisible();
const btnConsultar = Selector('#BtnConsultarCertificadosCon').filterVisible();
const btnEliminar = Selector('#BtnEliminarCertificadosCon').filterVisible();
const sinDatos = Selector('#certificados-filtros, #PnlGestionCertificados').filterVisible()
    .find('span, div')
    .withText(/No se encontraron (datos|registros)/i);
const toastExito = Selector('#root, .erp-toast, .dx-toast-message, .swal2-html-container').filterVisible()
    .withText(/Registro\(s\) eliminado\(s\) con éxito/i);
const filasGrid = Selector('#PnlGestionCertificados, #certificados-filtros').filterVisible()
    .find('.dx-datagrid tr.dx-data-row').filterVisible();

async function aceptarSiExiste(t, timeout = 3000) {
    if (await btnConfirmar.with({ timeout }).exists) {
        await t.click(btnConfirmar.nth(0)).wait(1000);
    }
}

/** Abre el dropdown del filtro y elige una opción por texto (sin ids dx-*). */
async function elegirEnFiltroLista(t, contenedor, textoOpcion) {
    const icono = contenedor.find('.dx-dropdowneditor-icon, .dx-lookup-field').filterVisible();
    if (await icono.exists) {
        await t.click(icono.nth(0)).wait(1000);
    } else {
        await t.click(contenedor).wait(1000);
    }

    const overlay = Selector('.dx-overlay-content').filterVisible();
    const filtroOverlay = overlay.find('.dx-texteditor-input').filterVisible();
    if (await filtroOverlay.with({ timeout: 1500 }).exists) {
        await t.typeText(filtroOverlay.nth(0), String(textoOpcion).split(' ')[0], { replace: true }).wait(1500);
    }

    const opcion = overlay.find('.dx-list-item, .dx-item-content, .dx-checkbox, span, div')
        .withText(textoOpcion);
    await t
        .expect(opcion.with({ timeout: 15000 }).exists)
        .ok(`No apareció la opción "${textoOpcion}" en el filtro`)
        .click(opcion.nth(0))
        .wait(800);

    const aceptar = overlay.find('span, button, .dx-button').withText('Aceptar').filterVisible();
    if (await aceptar.with({ timeout: 1500 }).exists) {
        await t.click(aceptar.nth(0)).wait(500);
    }
}

async function abrirCertificados(t) {
    await abrirMovimientos360(t, 'Certificados');
    await t
        .expect(esqueleto.exists).notOk({ timeout: 25000 })
        .expect(panel.with({ timeout: 20000 }).visible)
        .ok('No cargó Movimientos > Certificados')
        .expect(btnConsultar.with({ timeout: 15000 }).visible)
        .ok('No está BtnConsultarCertificadosCon');
}

async function consultar(t) {
    await t
        .click(btnConsultar.find('span, div').withText('Consultar').nth(0))
        .wait(3000);
}

async function ejecutarPruebaCertificados(t, config) {
    await ingresarAplicacion(t, config);
    await abrirCertificados(t);

    // 1. Filtros restrictivos → sin datos
    await elegirEnFiltroLista(t, filtroTercero, TERCERO_FILTRO);
    await elegirEnFiltroLista(t, filtroCuenta, CUENTA_FILTRO);
    await consultar(t);
    await t.expect(sinDatos.with({ timeout: 15000 }).exists)
        .ok('Con GENERAL + Cuenta Inicial se esperaba el mensaje de sin datos');

    // 2. Volver a Todos / Todos y consultar
    await elegirEnFiltroLista(t, filtroTercero, 'Todos');
    await elegirEnFiltroLista(t, filtroCuenta, 'Todos');
    await consultar(t);

    // 3. Si hay filas: marcar una, eliminar y validar éxito
    if (await filasGrid.with({ timeout: 8000 }).exists) {
        const check = filasGrid.nth(0).find('.dx-checkbox-icon, .dx-select-checkbox').filterVisible();
        await t
            .expect(check.exists).ok('No hay checkbox en la fila del grid de certificados')
            .click(check.nth(0))
            .wait(500)
            .expect(btnEliminar.with({ timeout: 10000 }).visible).ok('No está BtnEliminarCertificadosCon')
            .click(btnEliminar.find('span, div').withText('Eliminar').nth(0))
            .expect(Selector('button').withText('Eliminar').with({ timeout: 10000 }).visible)
            .ok('No pidió confirmación para eliminar')
            .click(Selector('button').withText('Eliminar').filterVisible().nth(0))
            .wait(2000);
        await aceptarSiExiste(t, 2000);
        await t.expect(toastExito.with({ timeout: 15000 }).exists)
            .ok('No apareció el mensaje de eliminación exitosa');
    }

    await cerrarPestana360(t);
    await aceptarSiExiste(t, 2000);
    await cerrarSesion360(t);
}

fixture `Prueba Certificados Contable - Test Hgi360`
    .page(testContableConfig.pagina)
    .afterEach(async t => {
        await limpiarCacheChromeTestCafe(t);
    });

test('Certificados Contable - consultar filtros y eliminar - Test Hgi360', async t => {
    await ejecutarPruebaCertificados(t, testContableConfig);
});
