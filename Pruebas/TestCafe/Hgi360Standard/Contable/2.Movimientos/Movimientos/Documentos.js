import { Selector } from 'testcafe';
import {
    abrirMovimientos360,
    cerrarPestana360,
    cerrarSesion360,
    elegirEnLookup360,
    ingresarAplicacion,
    limpiarCacheChromeTestCafe
} from '../../../../../../Funciones/HelpersHgi360Web.js';
import { testContable8901Config } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Contable > Movimientos > Documentos (test.hgi360.com, AutContable).
 * [13-dic-2026] Flujo verificado en vivo (HGI-09): Nuevo → comprobante → Guardar encabezado →
 * línea por teclado (Cuenta Enter, Detalle Enter, Tercero Enter queda en 0, Débito Enter Crédito) →
 * BtnGuardarLineaConDocumentoDetalle. Mensajes: "Documento guardado/actualizado con exito",
 * "Documento eliminado con éxito"; la confirmación de eliminar es .swal2-confirm.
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
const toast = texto => Selector('.dx-toast-message, .dx-toast-content, [role=alert], .Toastify__toast').withText(texto).filterVisible();
const btnConfirmarEliminar = Selector('.swal2-popup button.swal2-confirm').filterVisible();
const enfocado = selector => selector.nth(0).focused;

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
async function nuevoDocumento(t, guardarEncabezado = true) {
    await t.click(listaNuevo.find('.dx-icon.dx-icon-add, .dx-button-content').nth(0)).wait(2000);
    if (!(await campoComprobante.with({ timeout: 3000 }).exists)) {
        await t.click(listaNuevo.nth(0)).wait(2000);
    }
    await t.expect(campoComprobante.with({ timeout: 15000 }).visible)
        .ok('No se abrió el formulario tras BtnNuevoConDocumento');
    await elegirEnLookup360(t, LOOKUP_COMPROBANTE, COMPROBANTE_TEXTO, COMPROBANTE);
    if (!guardarEncabezado) return '';
    await t
        .expect(btnGuardarDoc.with({ timeout: 10000 }).visible).ok('No está Guardar del documento')
        .click(btnGuardarDoc.nth(0))
        .wait(2500);
    await aceptarDialogoSiExiste(t);
    await t
        .expect(toast(/guardado con [eé]xito/i).with({ timeout: 10000 }).exists)
        .ok('No salió "Documento guardado con exito" al guardar el encabezado')
        .expect(inputDetalle('Cuenta').with({ timeout: 15000 }).visible)
        .ok('No se habilitó la línea del detalle tras Guardar el encabezado');
    return await numeroDocumento.nth(0).value;
}

/** Línea del detalle por teclado: Cuenta → Detalle → Tercero (0) → Débito → Crédito; confirma con #BtnGuardarLineaConDocumentoDetalle. */
async function agregarLinea(t, cuenta, debito, credito) {
    const antes = await filasDetalle.count;
    await t
        .typeText(inputDetalle('Cuenta'), cuenta, { replace: true })
        .pressKey('enter')
        .expect(enfocado(inputDetalle('Detalle'))).ok(`La cuenta ${cuenta} no pasó al campo Detalle`, { timeout: 10000 })
        .typeText(inputDetalle('Detalle'), DETALLE, { replace: true })
        .pressKey('enter')
        .expect(enfocado(inputDetalle('Tercero'))).ok('No pasó al campo Tercero', { timeout: 10000 })
        .pressKey('enter') // acepta el tercero 0 - GENERAL
        .expect(enfocado(inputDetalle('Debito'))).ok('No pasó al campo Débito tras el Tercero', { timeout: 10000 });
    if (!debito) {
        await t
            .pressKey('enter')
            .expect(enfocado(inputDetalle('Credito'))).ok('No pasó al campo Crédito', { timeout: 10000 });
    }
    const campoValor = debito ? 'Debito' : 'Credito';
    await t
        .typeText(inputDetalle(campoValor), String(debito || credito), { replace: true })
        .expect(btnGuardarLinea.with({ timeout: 10000 }).visible)
        .ok('No está BtnGuardarLineaConDocumentoDetalle')
        .click(btnGuardarLinea.nth(0))
        .wait(1500);
    await aceptarDialogoSiExiste(t, 1000);
    await t.expect(await esperar(t, async () => await filasDetalle.count > antes, 10000))
        .ok(`No se agregó la línea (${campoValor} ${debito || credito}) con Guardar línea`);
}

async function guardarDocumento(t) {
    await t
        .click(btnGuardarDoc.nth(0))
        .expect(toast(/(guardado|actualizado) con [eé]xito/i).with({ timeout: 10000 }).exists)
        .ok('No salió el mensaje de documento guardado/actualizado');
    await aceptarDialogoSiExiste(t, 1000);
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
        .expect(btnConfirmarEliminar.with({ timeout: 10000 }).visible)
        .ok('No pidió confirmación para eliminar')
        .click(btnConfirmarEliminar.nth(0))
        .expect(toast(/eliminado con [eé]xito/i).with({ timeout: 10000 }).exists)
        .ok('No salió "Documento eliminado con éxito"');
}

async function cerrarDocumentos(t) {
    await t.pressKey('esc');
    await cerrarPestana360(t);
    await aceptarDialogoSiExiste(t, 3000);
}

async function ejecutarPruebaDocumentos(t, config) {
    await ingresarAplicacion(t, config);
    await abrirListaDocumentos(t);
    const numero = await nuevoDocumento(t);

    let eliminado = false;
    try {
        // 1. Crear: débito y crédito por el mismo valor
        await agregarLinea(t, CUENTA, VALOR_1, 0);
        await agregarLinea(t, CUENTA, 0, VALOR_1);
        await validarCuadrado(t, VALOR_1, 'Al crear');
        await guardarDocumento(t);

        // 2. Modificar: otro par débito/crédito
        await agregarLinea(t, CUENTA, VALOR_2, 0);
        await agregarLinea(t, CUENTA, 0, VALOR_2);
        await validarCuadrado(t, VALOR_1 + VALOR_2, 'Después de modificar');
        await t.expect(filasDetalle.count).eql(4, 'El documento modificado no tiene las 4 líneas');
        await guardarDocumento(t);

        // 3. Eliminar
        await eliminarDocumento(t);
        eliminado = true;
        await cerrarDocumentos(t);
    } finally {
        if (!eliminado && numero) {
            try {
                if (!await formulario.exists) {
                    await abrirListaDocumentos(t);
                    await nuevoDocumento(t, false); // solo elige el comprobante, no crea otro documento
                }
                await t.typeText(numeroDocumento, String(numero), { replace: true }).pressKey('enter').wait(2000);
                await eliminarDocumento(t);
                await cerrarDocumentos(t);
            } catch (e) {
                // se deja el error original
            }
        }
    }
    await cerrarSesion360(t);
}

fixture `Prueba Documentos Contable - Test Hgi360 Standard`
    .page(testContable8901Config.pagina)
    .afterEach(async t => {
        await limpiarCacheChromeTestCafe(t);
    });

test('Prueba Documentos Test Hgi360 contable - Test Hgi360 Standard', async t => {
    await ejecutarPruebaDocumentos(t, testContable8901Config);
});
