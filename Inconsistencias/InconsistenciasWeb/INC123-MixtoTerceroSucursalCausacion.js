import { Selector } from 'testcafe';
import {
    abrirHerramientas360,
    abrirMovimientos360,
    cerrarPestana360,
    cerrarSesion360,
    elegirEnLookup360,
    ingresarAplicacion,
    limpiarCacheChromeTestCafe
} from '../../Funciones/HelpersHgi360Web.js';
import { testContableConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';

const btnConfirmarDialogo = Selector('button.swal2-confirm').filterVisible();

/**
 * INC123 - Parámetros > General: el modo contable Mixto debe estar activo; si no, se activa.
 * Luego en Contable > Movimientos > Documentos, al elegir la cuenta 11050501 en el detalle,
 * el campo Tercero no es editable y el campo Sucursal sí lo es (test.hgi360.com, AutContable).
 *
 * [11-dic-2026] Lista (#BtnNuevoConDocumento) → formulario (#PnlGestionConDocumentos).
 * Tras elegir comprobante se guarda el encabezado y la línea se confirma con
 * #BtnGuardarLineaConDocumentoDetalle. Si el documento queda guardado se elimina al final.
 */

const CUENTA = '11050501';
const COMPROBANTE = '09';
const COMPROBANTE_TEXTO = '09 - CAJA MENOR';
const RADIO_MODO = '#TxtPrm_General_IntModoGral .dx-radiobutton';

const LOOKUP_COMPROBANTE = '#ConDocumento_Gestion_Comprobante';
const esqueleto = Selector('.erp-page-skeleton-toolbar').filterVisible();
const listaNuevo = Selector('#BtnNuevoConDocumento').filterVisible();
const formulario = Selector('#PnlGestionConDocumentos').filterVisible();
const campoComprobante = Selector(`${LOOKUP_COMPROBANTE} .dx-lookup-field`).filterVisible();
const numeroDocumento = Selector('#txtConDocumentoGestion .dx-texteditor-input').filterVisible();
const btnGuardarDoc = Selector('#BtnGuardarConDocumento span').withText('Guardar').filterVisible();
const btnEliminarDoc = Selector('#PnlGestionConDocumentos span').withText('Eliminar').filterVisible();
const campoDetalle = nombre => Selector(
    `#txtConDocumento_Detalle_${nombre}, #txtConDocumento_Detalle_${nombre}_cursor_1`
).filterVisible();
const inputDetalle = nombre => campoDetalle(nombre).find('.dx-texteditor-input');
const buscarCuenta = campoDetalle('Cuenta').find('[role="button"][aria-label="Buscar"], .dx-icon-search');

async function esSoloLectura(selector) {
    const nodo = selector.nth(0);
    if (!await nodo.exists) {
        return null;
    }
    const clase = await nodo.classNames;
    if (clase.includes('dx-state-readonly') || clase.includes('dx-state-disabled')) {
        return true;
    }
    const input = nodo.find('.dx-texteditor-input');
    if (await input.exists) {
        if (await input.hasAttribute('readonly') || await input.hasAttribute('disabled')) {
            return true;
        }
        if (await input.getAttribute('aria-readonly') === 'true' || await input.getAttribute('aria-disabled') === 'true') {
            return true;
        }
    }
    if (await nodo.getAttribute('aria-disabled') === 'true' || await nodo.getAttribute('aria-readonly') === 'true') {
        return true;
    }
    return false;
}

async function asegurarModoMixto(t) {
    await abrirHerramientas360(t, 'Parámetros');
    await t
        .expect(Selector('[id^="tabs_parametros_"]').with({ timeout: 20000 }).exists).ok('No cargó Parámetros')
        .click(Selector('#BtnEditar_btn, #BtnEditar').filterVisible().nth(0))
        .wait(2000);

    const radios = Selector(RADIO_MODO).filterVisible();
    if (!await radios.exists) {
        const pestanas = Selector('[id^="tabs_parametros_"]').filterVisible();
        const total = await pestanas.count;
        for (let i = 0; i < total && !await radios.exists; i++) {
            await t.click(pestanas.nth(i)).wait(1000);
        }
    }
    await t.expect(radios.exists).ok('No aparecieron los radios de modo contable en Parámetros > General');

    const mixto = radios.withText('Mixto');
    await t.expect(mixto.exists).ok('No está la opción Mixto en Modo Contable');
    if (!await mixto.hasClass('dx-radiobutton-checked')) {
        await t
            .click(mixto)
            .click(Selector('#BtnGuardar_btn, #BtnGuardar').filterVisible().nth(0))
            .expect(btnConfirmarDialogo.with({ timeout: 15000 }).exists)
            .ok('No apareció la confirmación al guardar Parámetros')
            .click(btnConfirmarDialogo)
            .wait(2000);
    }
    await cerrarPestana360(t);
}

/** Lista → Nuevo → comprobante → Guardar encabezado. */
async function nuevoDocumentoContable(t) {
    await t
        .expect(listaNuevo.with({ timeout: 20000 }).visible)
        .ok('No apareció BtnNuevoConDocumento en la lista de Documentos Contable');
    const icono = listaNuevo.find('.dx-icon.dx-icon-add');
    await t.click(await icono.exists ? icono.nth(0) : listaNuevo.nth(0)).wait(2000);
    await t.expect(campoComprobante.with({ timeout: 15000 }).visible)
        .ok('No se abrió el formulario tras BtnNuevoConDocumento');
    await elegirEnLookup360(t, LOOKUP_COMPROBANTE, COMPROBANTE_TEXTO, COMPROBANTE);
    await t
        .expect(btnGuardarDoc.with({ timeout: 10000 }).visible).ok('No está Guardar del documento')
        .click(btnGuardarDoc.nth(0))
        .wait(2500);
    if (await btnConfirmarDialogo.with({ timeout: 2000 }).exists) {
        await t.click(btnConfirmarDialogo);
    }
    await t.expect(inputDetalle('Cuenta').with({ timeout: 15000 }).visible)
        .ok(`No se habilitó el detalle tras elegir el comprobante ${COMPROBANTE}`);
}

async function seleccionarCuentaDetalle(t) {
    if (await buscarCuenta.exists) {
        await t.click(buscarCuenta.nth(0));
        const popup = Selector('.dx-popup-content, .dx-overlay-content').filterVisible();
        const cuentaEnPopup = popup.find('td').withExactText(CUENTA);
        if (!await cuentaEnPopup.with({ timeout: 4000 }).exists) {
            const filtro = popup.find('.dx-datagrid-search-panel .dx-texteditor-input, .dx-texteditor-input').filterVisible();
            if (await filtro.exists) {
                await t.typeText(filtro.nth(0), CUENTA, { replace: true }).wait(2000);
            }
        }
        if (await cuentaEnPopup.with({ timeout: 10000 }).exists) {
            await t.doubleClick(cuentaEnPopup.nth(0));
        } else {
            await t
                .pressKey('esc')
                .typeText(inputDetalle('Cuenta'), CUENTA, { replace: true })
                .pressKey('enter');
        }
    } else {
        await t
            .typeText(inputDetalle('Cuenta'), CUENTA, { replace: true })
            .pressKey('enter');
    }
    await t
        .wait(2000)
        .expect(inputDetalle('Cuenta').nth(0).value).match(new RegExp(`^\\s*${CUENTA}`),
            `No quedó la cuenta ${CUENTA} en la línea del detalle`, { timeout: 10000 });
}

async function limpiarDocumento(t) {
    const numero = await numeroDocumento.exists ? await numeroDocumento.nth(0).value : '';
    if (numero && await btnEliminarDoc.exists) {
        await t
            .click(btnEliminarDoc.nth(0));
        const confirmar = Selector('button').withText('Eliminar').filterVisible();
        if (await confirmar.with({ timeout: 10000 }).exists) {
            await t.click(confirmar.nth(0));
        } else if (await btnConfirmarDialogo.with({ timeout: 3000 }).exists) {
            await t.click(btnConfirmarDialogo);
        }
        await t.wait(2000);
    }
    await t.pressKey('esc');
    await cerrarPestana360(t);
    if (await btnConfirmarDialogo.with({ timeout: 3000 }).exists) {
        await t.click(btnConfirmarDialogo);
    }
}

async function ejecutarPrueba(t, config) {
    await ingresarAplicacion(t, config);
    await asegurarModoMixto(t);

    await abrirMovimientos360(t, 'Documentos');
    await t.expect(esqueleto.exists).notOk({ timeout: 20000 });

    try {
        await nuevoDocumentoContable(t);
        await seleccionarCuentaDetalle(t);

        const tercero = campoDetalle('Tercero');
        const sucursal = campoDetalle('Sucursal');
        await t
            .expect(tercero.with({ timeout: 10000 }).exists)
            .ok('No está el campo Tercero en el detalle del documento')
            .expect(sucursal.with({ timeout: 10000 }).exists)
            .ok('No está el campo Sucursal en el detalle del documento');

        // Igual que en la grabación: se enfoca Tercero/Sucursal para que apliquen reglas del modo Mixto
        await t.click(inputDetalle('Tercero').nth(0)).doubleClick(inputDetalle('Tercero').nth(0));
        await t.doubleClick(inputDetalle('Sucursal').nth(0)).wait(1000);

        let sucursalBloqueada = await esSoloLectura(sucursal);
        for (const inicio = Date.now(); sucursalBloqueada !== false && Date.now() - inicio < 10000;) {
            await t.wait(500);
            sucursalBloqueada = await esSoloLectura(sucursal);
        }
        const terceroBloqueado = await esSoloLectura(tercero);
        await t
            .expect(sucursalBloqueada)
            .eql(false, `Con la cuenta ${CUENTA} el campo Sucursal debería ser editable`)
            .expect(terceroBloqueado)
            .eql(true, `Con la cuenta ${CUENTA} el campo Tercero debería NO ser editable`);
    } finally {
        await limpiarDocumento(t).catch(() => undefined);
    }

    await cerrarSesion360(t);
}

fixture `INC123 Mixto Tercero/Sucursal en Documentos Contable - Test Hgi360 Contable`
    .page(testContableConfig.pagina)
    .afterEach(async t => {
        await limpiarCacheChromeTestCafe(t);
    });

test('INC123 Mixto Tercero no editable y Sucursal editable - Test Hgi360 Contable', async t => {
    await ejecutarPrueba(t, testContableConfig);
});
