import { Selector } from 'testcafe';
import {
    abrirMovimientos360,
    cerrarPestana360,
    cerrarSesion360,
    elegirEnLookup360,
    ingresarAplicacion,
    limpiarCacheChromeTestCafe
} from '../../../../../../Funciones/HelpersHgi360Web.js';
import { testContableConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Contable > Movimientos > Documentos (test.hgi360.com, usuario contable).
 * [11-dic-2026] Reescrita para Contable: antes era copia de la prueba de Administrativo (transacción 01FE con productos).
 * Formulario nuevo (React): Comprobante / Documento / Fecha, línea de captura #txtConDocumento_Detalle_<Campo>
 * y las líneas ya agregadas en #gridConDocumentos_DetalleConsulta.
 *  1. Crea un documento del comprobante 09 con una línea débito y una crédito por el mismo valor y lo guarda.
 *  2. Lo vuelve a abrir por número, le agrega otro par débito/crédito y lo guarda.
 *  3. Lo abre de nuevo, valida que el total débito cambió y quedó cuadrado, y lo elimina.
 */

const COMPROBANTE = '09'; // 09 - CAJA MENOR
const CUENTA_DEBITO = '11050501';
const CUENTA_CREDITO = '11050501';
const VALOR_1 = 1000;
const VALOR_2 = 500;
const DETALLE = 'PRUEBA QA DOCUMENTOS CONTABLE';

const LOOKUP_COMPROBANTE = '#ConDocumento_Gestion_Comprobante';
const btnConfirmarDialogo = Selector('button.swal2-confirm').filterVisible();
const esqueleto = Selector('.erp-page-skeleton-toolbar').filterVisible();
const formulario = Selector('#PnlGestionConDocumentos').filterVisible();
const campoComprobante = Selector(`${LOOKUP_COMPROBANTE} .dx-lookup-field`).filterVisible();
const numeroDocumento = Selector('#txtConDocumentoGestion .dx-texteditor-input').filterVisible();
const botonFormulario = texto => formulario
    .find(`[role="button"][aria-label="${texto}"], #Btn${texto}ConDocumento`)
    .filterVisible();
const campoDetalle = nombre => Selector(`#txtConDocumento_Detalle_${nombre}`).filterVisible();
const inputDetalle = nombre => campoDetalle(nombre).find('.dx-texteditor-input');
const buscarCuenta = campoDetalle('Cuenta').find('[role="button"][aria-label="Buscar"]');
const filasDetalle = Selector('#gridConDocumentos_DetalleConsulta tr.dx-data-row').filterVisible();
const totalDebito = Selector('#txtConDocumentoDescripcionDebito .dx-texteditor-input');
const totalCredito = Selector('#txtConDocumentoDescripcionCredito .dx-texteditor-input');
const totalDiferencia = Selector('#txtConDocumentoDescripcionDiferencia .dx-texteditor-input');

/** "1.500,00" -> 1500 */
const aNumero = texto => Number(String(texto || '0').replace(/[^\d,.-]/g, '').replace(/\./g, '').replace(',', '.')) || 0;
const leerValor = async selector => aNumero(await selector.exists ? await selector.nth(0).value : '0');

async function aceptarDialogoSiExiste(t, timeout = 2000) {
    if (await btnConfirmarDialogo.with({ timeout }).exists) {
        await t.click(btnConfirmarDialogo).wait(1000);
    }
}

/** true cuando el botón Buscar de la cuenta en la línea de captura está habilitado. */
async function detalleHabilitado(t, timeout) {
    const boton = buscarCuenta.nth(0);
    const inicio = Date.now();
    do {
        if (await boton.exists
            && await boton.getAttribute('aria-disabled') !== 'true'
            && !await boton.hasClass('dx-state-disabled')) {
            return true;
        }
        await t.wait(500);
    } while (Date.now() - inicio < timeout);
    return false;
}

/** Espera hasta `timeout` ms a que `fn()` devuelva true. */
async function esperar(t, fn, timeout) {
    const inicio = Date.now();
    let ok = await fn();
    while (!ok && Date.now() - inicio < timeout) {
        await t.wait(500);
        ok = await fn();
    }
    return ok;
}

async function abrirDocumentos(t) {
    await abrirMovimientos360(t, 'Documentos');
    await t
        .expect(esqueleto.exists).notOk({ timeout: 20000 })
        .expect(formulario.with({ timeout: 20000 }).visible).ok('No cargó el formulario de Movimientos > Documentos (Contable)')
        .expect(campoComprobante.with({ timeout: 15000 }).visible).ok('No apareció el campo Comprobante en el documento contable');
}

/** Documento nuevo con el comprobante elegido y la línea de captura habilitada. */
async function nuevoDocumento(t) {
    const nuevo = botonFormulario('Nuevo');
    if (await nuevo.exists) {
        await t.click(nuevo.nth(0)).wait(1000);
    }
    await elegirEnLookup360(t, LOOKUP_COMPROBANTE, COMPROBANTE, COMPROBANTE);
    await t.wait(1500);
    if (!await detalleHabilitado(t, 8000) && await nuevo.exists) {
        await t.click(nuevo.nth(0)).wait(1500);
    }
    await t.expect(await detalleHabilitado(t, 10000))
        .ok(`No se habilitó la línea del detalle después de elegir el comprobante ${COMPROBANTE}`);
}

/** Abre un documento existente del comprobante por su número. */
async function abrirDocumento(t, numero) {
    await elegirEnLookup360(t, LOOKUP_COMPROBANTE, COMPROBANTE, COMPROBANTE);
    await t
        .wait(1000)
        .typeText(numeroDocumento, String(numero), { replace: true })
        .pressKey('enter')
        .wait(1500);
    if (!await filasDetalle.with({ timeout: 5000 }).exists) {
        await t.click(Selector('#btnConsultarConDocumento').filterVisible());
    }
    await aceptarDialogoSiExiste(t);
    await t.expect(filasDetalle.with({ timeout: 15000 }).visible)
        .ok(`No cargaron las líneas del documento ${COMPROBANTE}-${numero}`);
}

async function elegirCuenta(t, cuenta) {
    await t
        .typeText(inputDetalle('Cuenta'), cuenta, { replace: true })
        .pressKey('enter')
        .wait(1500);
    // Si abrió el buscador, se elige la cuenta de la lista
    const cuentaEnPopup = Selector('.dx-popup-content, .dx-overlay-content').filterVisible()
        .find('td').withExactText(cuenta);
    if (await cuentaEnPopup.with({ timeout: 2000 }).exists) {
        await t.doubleClick(cuentaEnPopup.nth(0)).wait(1500);
    }
    await t.expect(inputDetalle('Cuenta').nth(0).value).match(new RegExp(`^\\s*${cuenta}`),
        `No quedó la cuenta ${cuenta} en la línea`, { timeout: 10000 });
}

/** Captura una línea (cuenta, detalle, débito o crédito) y espera que aparezca en el grid de líneas. */
async function agregarLinea(t, cuenta, debito, credito) {
    const antes = await filasDetalle.count;
    await elegirCuenta(t, cuenta);
    const detalle = inputDetalle('Detalle');
    if (await detalle.exists && !await detalle.hasAttribute('readonly')) {
        await t.typeText(detalle, DETALLE, { replace: true });
    }
    const campoValor = debito ? 'Debito' : 'Credito';
    await t
        .typeText(inputDetalle(campoValor), String(debito || credito), { replace: true })
        .pressKey('enter')
        .wait(1500);

    // Si con Enter no se agregó, se usa el botón de la columna de acción de la línea de captura
    if (await filasDetalle.count <= antes) {
        const accion = Selector('#gridConDocumentos_DetalleCaptura td.cdoc-col-accion')
            .find('[role="button"], .dx-link, i').filterVisible();
        if (await accion.exists) {
            await t.click(accion.nth(0)).wait(1500);
        }
    }
    await aceptarDialogoSiExiste(t, 1000);
    await t.expect(await esperar(t, async () => await filasDetalle.count > antes, 10000))
        .ok(`No se agregó la línea de la cuenta ${cuenta} (${campoValor} ${debito || credito})`);
}

async function guardarDocumento(t) {
    await t.click(botonFormulario('Guardar').nth(0)).wait(3000);
    await aceptarDialogoSiExiste(t);
    const numero = await numeroDocumento.nth(0).value;
    await t.expect(numero).ok('El documento contable no quedó guardado (sin número)');
    return numero;
}

async function validarCuadrado(t, valorEsperado, momento) {
    await esperar(t, async () => await leerValor(totalDebito) === valorEsperado, 10000);
    await t
        .expect(await leerValor(totalDebito)).eql(valorEsperado, `${momento}: el total débito no es ${valorEsperado}`)
        .expect(await leerValor(totalCredito)).eql(valorEsperado, `${momento}: el total crédito no es ${valorEsperado}`)
        .expect(await leerValor(totalDiferencia)).eql(0, `${momento}: el documento no quedó cuadrado`);
}

async function eliminarDocumento(t) {
    const eliminar = formulario.find('[role="button"][aria-label="Eliminar"], #BtnEliminarConDocumento').filterVisible();
    await t
        .expect(eliminar.with({ timeout: 10000 }).visible).ok('No apareció el botón Eliminar en el documento guardado')
        .click(eliminar.nth(0))
        .expect(btnConfirmarDialogo.with({ timeout: 10000 }).visible).ok('No pidió confirmación para eliminar el documento')
        .click(btnConfirmarDialogo)
        .wait(2000);
    await aceptarDialogoSiExiste(t);
}

async function cerrarDocumentos(t) {
    await t.pressKey('esc');
    await cerrarPestana360(t);
    await aceptarDialogoSiExiste(t, 3000);
}

async function ejecutarPruebaDocumentos(t, config) {
    await ingresarAplicacion(t, config);

    // 1. Crear
    await abrirDocumentos(t);
    await nuevoDocumento(t);
    await agregarLinea(t, CUENTA_DEBITO, VALOR_1, 0);
    await agregarLinea(t, CUENTA_CREDITO, 0, VALOR_1);
    await validarCuadrado(t, VALOR_1, 'Al crear');
    const numero = await guardarDocumento(t);
    await cerrarDocumentos(t);

    let eliminado = false;
    try {
        // 2. Modificar: se agrega otro par débito/crédito
        await abrirDocumentos(t);
        await abrirDocumento(t, numero);
        await validarCuadrado(t, VALOR_1, 'Al abrir el documento guardado');
        await t.expect(filasDetalle.count).eql(2, 'El documento guardado no tiene las 2 líneas');
        await agregarLinea(t, CUENTA_DEBITO, VALOR_2, 0);
        await agregarLinea(t, CUENTA_CREDITO, 0, VALOR_2);
        await guardarDocumento(t);
        await cerrarDocumentos(t);

        // 3. Validar el cambio y eliminar
        await abrirDocumentos(t);
        await abrirDocumento(t, numero);
        await validarCuadrado(t, VALOR_1 + VALOR_2, 'Después de modificar');
        await t.expect(filasDetalle.count).eql(4, 'El documento modificado no tiene las 4 líneas');
        await eliminarDocumento(t);
        eliminado = true;
        await cerrarDocumentos(t);
    } finally {
        if (!eliminado) {
            // Si algo falló, se intenta no dejar el documento de prueba
            try {
                if (!await formulario.exists) await abrirDocumentos(t);
                await abrirDocumento(t, numero);
                await eliminarDocumento(t);
                await cerrarDocumentos(t);
            } catch (e) {
                // se deja el error original
            }
        }
    }
    await cerrarSesion360(t);
}

fixture `Prueba Documentos Contable - Test Hgi360`
    .page(testContableConfig.pagina)
    .afterEach(async t => {
        await limpiarCacheChromeTestCafe(t);
    });

test('Prueba Documentos Test Hgi360 contable - Test Hgi360', async t => {
    await ejecutarPruebaDocumentos(t, testContableConfig);
});
