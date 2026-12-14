import { Selector } from 'testcafe';
import {
    abrirMovimiento,
    cerrarPestana,
    cerrarSesion,
    filtrarPor,
    ingresarAplicacion,
    seleccionarOpcion
} from '../../../../../../Funciones/HelpersHappgi.js';
import { testHappgiLiteContableConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Contable > Movimientos > Documentos (test.happgi.com, empresa 8901, AutContable). Revisada en vivo el 14-dic-2026.
 * Happgi Lite usa el formulario de captura en línea: la lista abre con #BtnNuevoConDocumento, el comprobante es el
 * lookup #ConDocumento_Gestion_Comprobante y cada línea del detalle tiene campos con sufijo de fila
 * (#txtConDocumento_Detalle_CuentaContable_1, _Detalle_1, _Tercero_1, _Debito_1, _Credito_1...) y el botón
 * de confirmar línea #txtConDocumento_Detalle_Boton_1. No existe el grid gridConDocumentos_DetalleConsulta ni
 * #BtnGuardarLineaConDocumentoDetalle de la versión anterior. En Lite 8901 el lookup de comprobantes solo trae
 * "0 - General" (no existen 09 CAJA MENOR ni 21 AJUSTES CONTABLES de Plus): se usa 0 - General.
 *  1. Crea un documento con débito y crédito por el mismo valor, guarda y valida totales cuadrados.
 *  2. Elimina el documento.
 * Hallazgo del 14-dic-2026 (Plus 8902 y Lite 8901): al abrir Documentos sale "Método no encontrado ...ConsultaInactivos()" y al escribir
 * la cuenta 11050501 responde "Cuenta no existe o no es de nivel de detalle" (el plan de cuentas no carga).
 * La prueba falla mientras el ERP tenga ese error. El orden de captura de la línea (Enter entre campos y botón de
 * confirmar) no se pudo recorrer completo en vivo por ese error.
 */

const COMPROBANTE = '0';
const COMPROBANTE_TEXTO = '0 - General';
const CUENTA = '11050501';
const VALOR = 1000;
const DETALLE = 'PRUEBA QA DOCUMENTOS CONTABLE HAPPGI';

const btnNuevo = Selector('#BtnNuevoConDocumento').filterVisible();
const campoComprobante = Selector('#ConDocumento_Gestion_Comprobante .dx-lookup-field').filterVisible();
const numeroDocumento = Selector('#txtConDocumentoGestion').filterVisible();
const btnGuardar = Selector('#BtnGuardarConDocumento').filterVisible();
const btnEliminar = Selector('#BtnEliminarConDocumento').filterVisible();
const campoLinea = (nombre, fila) => Selector(`#txtConDocumento_Detalle_${nombre}${nombre ? '_' : ''}${fila} .dx-texteditor-input`);
const btnLinea = fila => Selector(`#txtConDocumento_Detalle_Boton_${fila}`).filterVisible();
const totalDebito = Selector('#txtConDocumentoDescripcionDebito .dx-texteditor-input');
const totalCredito = Selector('#txtConDocumentoDescripcionCredito .dx-texteditor-input');
const totalDiferencia = Selector('#txtConDocumentoDescripcionDiferencia .dx-texteditor-input');
const avisoError = Selector('.swal2-popup, .dx-toast-message, .dx-overlay-content').filterVisible().withText(/error|no encontrado|no existe/i);
const btnConfirmar = Selector('button.swal2-confirm').filterVisible();

const aNumero = texto => Number(String(texto || '0').replace(/[^\d,.-]/g, '').replace(/\./g, '').replace(',', '.')) || 0;

async function sinError(t, momento) {
    if (await avisoError.with({ timeout: 1500 }).exists) {
        const texto = (await avisoError.innerText).replace(/\s+/g, ' ');
        await t.expect(false).ok(`${momento}: el ERP respondió "${texto}"`);
    }
}

async function aceptarSiExiste(t) {
    if (await btnConfirmar.with({ timeout: 2000 }).exists) {
        await t.click(btnConfirmar).wait(1000);
    }
}

async function nuevoDocumento(t) {
    await abrirMovimiento(t, 'Documentos');
    await t.expect(btnNuevo.with({ timeout: 20000 }).visible).ok('No apareció BtnNuevoConDocumento en Documentos');
    await sinError(t, 'Abrir Documentos');
    await t.click(btnNuevo).wait(1500).click(campoComprobante);
    await filtrarPor(t, COMPROBANTE);
    await t.wait(1500);
    await seleccionarOpcion(t, COMPROBANTE_TEXTO);
    await t
        .wait(1500)
        .expect(campoLinea('CuentaContable', 1).with({ timeout: 15000 }).visible).ok('No apareció la primera línea del detalle');
}

/** Captura una línea: Cuenta, Detalle, Tercero (0 - GENERAL), Débito o Crédito y confirma con el botón de la fila. */
async function agregarLinea(t, fila, debito, credito) {
    await t
        .typeText(campoLinea('CuentaContable', fila), CUENTA, { replace: true })
        .pressKey('enter')
        .wait(1500);
    await sinError(t, `Cuenta ${CUENTA} en la línea ${fila}`);
    await t
        .typeText(campoLinea('', fila), DETALLE, { replace: true })
        .pressKey('enter')
        .typeText(campoLinea(debito ? 'Debito' : 'Credito', fila), String(debito || credito), { replace: true })
        .pressKey('enter')
        .wait(1000);
    if (await btnLinea(fila).exists) {
        await t.click(btnLinea(fila)).wait(1500);
    }
    await sinError(t, `Guardar la línea ${fila}`);
    await t.expect(campoLinea('CuentaContable', fila + 1).with({ timeout: 10000 }).visible)
        .ok(`No se habilitó la línea ${fila + 1} después de confirmar la ${fila}`);
}

fixture `Prueba Documentos Contable - Test HappgiLite Contable`
    .page(testHappgiLiteContableConfig.pagina);

test('Prueba Documentos Contable Happgi - Test HappgiLite Contable', async t => {
    await ingresarAplicacion(t, testHappgiLiteContableConfig);
    await nuevoDocumento(t);
    await agregarLinea(t, 1, VALOR, 0);
    await agregarLinea(t, 2, 0, VALOR);
    await t
        .expect(aNumero(await totalDebito.value)).eql(VALOR, `El total débito no es ${VALOR}`)
        .expect(aNumero(await totalCredito.value)).eql(VALOR, `El total crédito no es ${VALOR}`)
        .expect(aNumero(await totalDiferencia.value)).eql(0, 'El documento no quedó cuadrado');

    await t.click(btnGuardar).wait(3000);
    await sinError(t, 'Guardar el documento');
    await aceptarSiExiste(t);
    await t.expect(numeroDocumento.value).notEql('', 'El documento no quedó guardado (sin número)', { timeout: 10000 });

    await t
        .expect(btnEliminar.with({ timeout: 10000 }).visible).ok('No apareció Eliminar en el documento guardado')
        .click(btnEliminar)
        .expect(btnConfirmar.with({ timeout: 10000 }).visible).ok('No pidió confirmación para eliminar')
        .click(btnConfirmar)
        .wait(2000);
    await sinError(t, 'Eliminar el documento');
    await aceptarSiExiste(t);
    await cerrarPestana(t);
    await cerrarSesion(t);
});
