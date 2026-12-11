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
 * Contable > Movimientos > Documentos (test.hgi360.com, AutContable).
 * [11-dic-2026] Formulario React Contable: la opción abre la lista (#BtnNuevoConDocumento);
 * el formulario (#PnlGestionConDocumentos) sale con Nuevo. Las líneas se confirman con
 * #BtnGuardarLineaConDocumentoDetalle.
 *  1. Crea documento comprobante 09 con débito y crédito por el mismo valor y guarda.
 *  2. Agrega otro par débito/crédito, guarda y valida totales.
 *  3. Elimina el documento.
 */

const COMPROBANTE = '09';
const COMPROBANTE_TEXTO = '09 - CAJA MENOR';
const CUENTA = '11050501';
const VALOR_1 = 1000;
const VALOR_2 = 500;
const DETALLE = 'PRUEBA QA DOCUMENTOS CONTABLE';

const LOOKUP_COMPROBANTE = '#ConDocumento_Gestion_Comprobante';
const btnConfirmarDialogo = Selector('button.swal2-confirm').filterVisible();
const esqueleto = Selector('.erp-page-skeleton-toolbar').filterVisible();
const listaNuevo = Selector('#BtnNuevoConDocumento').filterVisible();
const formulario = Selector('#PnlGestionConDocumentos').filterVisible();
const campoComprobante = Selector(`${LOOKUP_COMPROBANTE} .dx-lookup-field`).filterVisible();
const numeroDocumento = Selector('#txtConDocumentoGestion .dx-texteditor-input').filterVisible();
const btnGuardarDoc = Selector('#BtnGuardarConDocumento span').withText('Guardar').filterVisible();
const btnEliminarDoc = Selector('#PnlGestionConDocumentos span').withText('Eliminar').filterVisible();
const btnGuardarLinea = Selector('#BtnGuardarLineaConDocumentoDetalle .dx-icon.dx-icon-save, #BtnGuardarLineaConDocumentoDetalle').filterVisible();
const inputDetalle = nombre => Selector(`#txtConDocumento_Detalle_${nombre} .dx-texteditor-input`).filterVisible();
const filasDetalle = Selector('#gridConDocumentos_DetalleConsulta tr.dx-data-row').filterVisible();
const totalDebito = Selector('#txtConDocumentoDescripcionDebito .dx-texteditor-input');
const totalCredito = Selector('#txtConDocumentoDescripcionCredito .dx-texteditor-input');
const totalDiferencia = Selector('#txtConDocumentoDescripcionDiferencia .dx-texteditor-input');

const aNumero = texto => Number(String(texto || '0').replace(/[^\d,.-]/g, '').replace(/\./g, '').replace(',', '.')) || 0;
const leerValor = async selector => aNumero(await selector.exists ? await selector.nth(0).value : '0');

async function aceptarDialogoSiExiste(t, timeout = 2000) {
    if (await btnConfirmarDialogo.with({ timeout }).exists) {
        await t.click(btnConfirmarDialogo).wait(1000);
    }
}

async function esperar(t, fn, timeout) {
    const inicio = Date.now();
    let ok = await fn();
    while (!ok && Date.now() - inicio < timeout) {
        await t.wait(500);
        ok = await fn();
    }
    return ok;
}

async function abrirListaDocumentos(t) {
    await abrirMovimientos360(t, 'Documentos');
    await t
        .expect(esqueleto.exists).notOk({ timeout: 20000 })
        .expect(listaNuevo.with({ timeout: 20000 }).visible)
        .ok('No apareció BtnNuevoConDocumento en la lista de Documentos Contable');
}

/** Lista → Nuevo → comprobante → Guardar encabezado (habilita el detalle). */
async function nuevoDocumento(t) {
    await t.click(listaNuevo.find('.dx-icon.dx-icon-add, .dx-button-content').nth(0)).wait(2000);
    if (!(await campoComprobante.with({ timeout: 3000 }).exists)) {
        await t.click(listaNuevo.nth(0)).wait(2000);
    }
    await t.expect(campoComprobante.with({ timeout: 15000 }).visible)
        .ok('No se abrió el formulario tras BtnNuevoConDocumento');
    await elegirEnLookup360(t, LOOKUP_COMPROBANTE, COMPROBANTE_TEXTO, COMPROBANTE);
    await t
        .expect(btnGuardarDoc.with({ timeout: 10000 }).visible).ok('No está Guardar del documento')
        .click(btnGuardarDoc.nth(0))
        .wait(2500);
    await aceptarDialogoSiExiste(t);
    await t.expect(inputDetalle('Cuenta').with({ timeout: 15000 }).visible)
        .ok('No se habilitó la línea del detalle tras Guardar el encabezado');
}

async function elegirCuenta(t, cuenta) {
    await t
        .typeText(inputDetalle('Cuenta'), cuenta, { replace: true })
        .pressKey('enter')
        .wait(1500);
    const cuentaEnPopup = Selector('.dx-popup-content, .dx-overlay-content').filterVisible()
        .find('td').withExactText(cuenta);
    if (await cuentaEnPopup.with({ timeout: 2000 }).exists) {
        await t.doubleClick(cuentaEnPopup.nth(0)).wait(1000);
    }
}

/** Confirma la línea con #BtnGuardarLineaConDocumentoDetalle. */
async function agregarLinea(t, cuenta, debito, credito) {
    const antes = await filasDetalle.count;
    await elegirCuenta(t, cuenta);

    const tercero = inputDetalle('Tercero');
    if (await tercero.exists) {
        await t.click(tercero.nth(0)).doubleClick(tercero.nth(0));
    }
    const sucursal = inputDetalle('Sucursal');
    if (await sucursal.exists) {
        await t.doubleClick(sucursal.nth(0));
    }
    const detalle = inputDetalle('Detalle');
    if (await detalle.exists && !await detalle.hasAttribute('readonly')) {
        await t.typeText(detalle, DETALLE, { replace: true });
    }

    const campoValor = debito ? 'Debito' : 'Credito';
    const inputValor = inputDetalle(campoValor);
    await t
        .doubleClick(inputValor.nth(0))
        .typeText(inputValor, String(debito || credito), { replace: true })
        .expect(btnGuardarLinea.with({ timeout: 10000 }).visible)
        .ok('No está BtnGuardarLineaConDocumentoDetalle')
        .click(btnGuardarLinea.nth(0))
        .wait(2000);
    await aceptarDialogoSiExiste(t, 1000);
    await t.expect(await esperar(t, async () => await filasDetalle.count > antes, 10000))
        .ok(`No se agregó la línea (${campoValor} ${debito || credito}) con Guardar línea`);
}

async function guardarDocumento(t) {
    await t.click(btnGuardarDoc.nth(0)).wait(3000);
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
    await t
        .expect(btnEliminarDoc.with({ timeout: 10000 }).visible).ok('No apareció Eliminar en el documento')
        .click(btnEliminarDoc.nth(0))
        .expect(Selector('button').withText('Eliminar').with({ timeout: 10000 }).visible)
        .ok('No pidió confirmación para eliminar')
        .click(Selector('button').withText('Eliminar').filterVisible().nth(0))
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
    await abrirListaDocumentos(t);
    await nuevoDocumento(t);

    await agregarLinea(t, CUENTA, VALOR_1, 0);
    await agregarLinea(t, CUENTA, 0, VALOR_1);
    await validarCuadrado(t, VALOR_1, 'Al crear');
    const numero = await guardarDocumento(t);

    let eliminado = false;
    try {
        await agregarLinea(t, CUENTA, VALOR_2, 0);
        await agregarLinea(t, CUENTA, 0, VALOR_2);
        await validarCuadrado(t, VALOR_1 + VALOR_2, 'Después de modificar');
        await t.expect(filasDetalle.count).eql(4, 'El documento modificado no tiene las 4 líneas');
        await guardarDocumento(t);
        await eliminarDocumento(t);
        eliminado = true;
        await cerrarDocumentos(t);
    } finally {
        if (!eliminado) {
            try {
                if (!await formulario.exists) {
                    await abrirListaDocumentos(t);
                    await nuevoDocumento(t);
                    await t.typeText(numeroDocumento, String(numero), { replace: true }).pressKey('enter').wait(2000);
                }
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
