import {
    test,
    expect,
    abrirMovimiento,
    cerrarPestana,
    cerrarSesion,
    escribir,
    existe,
    filtrarPor,
    ingresarAplicacion,
    seleccionarOpcion
} from '../../../../../../Funciones/HelpersHappgiPW.js';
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

const btnNuevo = page => page.locator('#BtnNuevoConDocumento').filter({ visible: true });
const campoComprobante = page => page.locator('#ConDocumento_Gestion_Comprobante .dx-lookup-field').filter({ visible: true });
const numeroDocumento = page => page.locator('#txtConDocumentoGestion').filter({ visible: true });
const btnGuardar = page => page.locator('#BtnGuardarConDocumento').filter({ visible: true });
const btnEliminar = page => page.locator('#BtnEliminarConDocumento').filter({ visible: true });
const campoLinea = (page, nombre, fila) => page.locator(`#txtConDocumento_Detalle_${nombre}${nombre ? '_' : ''}${fila} .dx-texteditor-input`);
const btnLinea = (page, fila) => page.locator(`#txtConDocumento_Detalle_Boton_${fila}`).filter({ visible: true });
const totalDebito = page => page.locator('#txtConDocumentoDescripcionDebito .dx-texteditor-input');
const totalCredito = page => page.locator('#txtConDocumentoDescripcionCredito .dx-texteditor-input');
const totalDiferencia = page => page.locator('#txtConDocumentoDescripcionDiferencia .dx-texteditor-input');
const avisoError = page => page.locator('.swal2-popup, .dx-toast-message, .dx-overlay-content')
    .filter({ visible: true })
    .filter({ hasText: /error|no encontrado|no existe/i });
const btnConfirmar = page => page.locator('button.swal2-confirm').filter({ visible: true });

const aNumero = texto => Number(String(texto || '0').replace(/[^\d,.-]/g, '').replace(/\./g, '').replace(',', '.')) || 0;
const leerValor = async locator => aNumero(await locator.first().inputValue().catch(() => '0'));

async function sinError(page, momento) {
    if (await existe(avisoError(page), 1500)) {
        const texto = (await avisoError(page).first().innerText()).replace(/\s+/g, ' ');
        expect(false, `${momento}: el ERP respondió "${texto}"`).toBeTruthy();
    }
}

async function aceptarSiExiste(page) {
    if (await existe(btnConfirmar(page), 2000)) {
        await btnConfirmar(page).first().click();
        await page.waitForTimeout(1000);
    }
}

async function nuevoDocumento(page) {
    await abrirMovimiento(page, 'Documentos');
    await expect(btnNuevo(page).first(), 'No apareció BtnNuevoConDocumento en Documentos').toBeVisible({ timeout: 20000 });
    await sinError(page, 'Abrir Documentos');
    await btnNuevo(page).first().click();
    await page.waitForTimeout(1500);
    await campoComprobante(page).first().click();
    await filtrarPor(page, COMPROBANTE);
    await page.waitForTimeout(1500);
    await seleccionarOpcion(page, COMPROBANTE_TEXTO);
    await page.waitForTimeout(1500);
    await expect(campoLinea(page, 'CuentaContable', 1).first(), 'No apareció la primera línea del detalle')
        .toBeVisible({ timeout: 15000 });
}

/** Captura una línea: Cuenta, Detalle, Tercero (0 - GENERAL), Débito o Crédito y confirma con el botón de la fila. */
async function agregarLinea(page, fila, debito, credito) {
    await campoLinea(page, 'CuentaContable', fila).first().click();
    await campoLinea(page, 'CuentaContable', fila).first().fill(CUENTA);
    await page.keyboard.press('Enter');
    await page.waitForTimeout(1500);
    await sinError(page, `Cuenta ${CUENTA} en la línea ${fila}`);
    await escribir(campoLinea(page, '', fila), DETALLE);
    await page.keyboard.press('Enter');
    const campoValor = campoLinea(page, debito ? 'Debito' : 'Credito', fila).first();
    await campoValor.click();
    await page.keyboard.press('Control+A');
    await page.keyboard.type(String(debito || credito));
    await page.keyboard.press('Enter');
    await page.waitForTimeout(1000);
    if (await existe(btnLinea(page, fila), 1000)) {
        await btnLinea(page, fila).first().click();
        await page.waitForTimeout(1500);
    }
    await sinError(page, `Guardar la línea ${fila}`);
    await expect(campoLinea(page, 'CuentaContable', fila + 1).first(), `No se habilitó la línea ${fila + 1} después de confirmar la ${fila}`)
        .toBeVisible({ timeout: 10000 });
}

async function validarCuadrado(page, valorEsperado) {
    await expect.poll(() => leerValor(totalDebito(page)), { message: `El total débito no es ${valorEsperado}`, timeout: 10000 })
        .toBe(valorEsperado);
    expect(await leerValor(totalCredito(page)), `El total crédito no es ${valorEsperado}`).toBe(valorEsperado);
    expect(await leerValor(totalDiferencia(page)), 'El documento no quedó cuadrado').toBe(0);
}

test.describe('Prueba Documentos Contable - Test HappgiLite Contable', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteContableConfig.pagina);
    });

    test('Prueba Documentos Contable Happgi - Test HappgiLite Contable', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiLiteContableConfig);
        await nuevoDocumento(page);
        await agregarLinea(page, 1, VALOR, 0);
        await agregarLinea(page, 2, 0, VALOR);
        await validarCuadrado(page, VALOR);

        await btnGuardar(page).first().click();
        await page.waitForTimeout(3000);
        await sinError(page, 'Guardar el documento');
        await aceptarSiExiste(page);
        await expect.poll(() => numeroDocumento(page).first().inputValue(), { message: 'El documento no quedó guardado (sin número)', timeout: 10000 })
            .not.toBe('');

        await expect(btnEliminar(page).first(), 'No apareció Eliminar en el documento guardado').toBeVisible({ timeout: 10000 });
        await btnEliminar(page).first().click();
        await expect(btnConfirmar(page).first(), 'No pidió confirmación para eliminar').toBeVisible({ timeout: 10000 });
        await btnConfirmar(page).first().click();
        await page.waitForTimeout(2000);
        await sinError(page, 'Eliminar el documento');
        await aceptarSiExiste(page);
        await cerrarPestana(page);
        await cerrarSesion(page);
    });
});
