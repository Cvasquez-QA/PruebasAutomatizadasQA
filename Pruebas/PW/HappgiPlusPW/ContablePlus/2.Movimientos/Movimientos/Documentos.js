import {
    test,
    expect,
    abrirMovimiento,
    cerrarPestana,
    cerrarSesion,
    escribir,
    existe,
    ingresarAplicacion,
    seleccionarOpcion,
} from '../../../../../../Funciones/HelpersHappgiPW.js';
import { testHappgiContableConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Happgi Contable > Movimientos > Documentos (test.happgi.com, AutContable).
 * [11-dic-2026] Ajustada al formulario Contable React (#BtnNuevoConDocumento / #ConDocumento_* /
 * #BtnGuardarLineaConDocumentoDetalle), igual que Contable360.
 */

const COMPROBANTE = '09';
const COMPROBANTE_TEXTO = '09 - CAJA MENOR';
const CUENTA = '11050501';
const VALOR_1 = 1000;
const VALOR_2 = 500;
const DETALLE = 'PRUEBA QA DOCUMENTOS CONTABLE HAPPGI';

const listaNuevo = page => page.locator('#BtnNuevoConDocumento').filter({ visible: true });
const formulario = page => page.locator('#PnlGestionConDocumentos').filter({ visible: true });
const campoComprobante = page => page.locator('#ConDocumento_Gestion_Comprobante .dx-lookup-field').filter({ visible: true });
const numeroDocumento = page => page.locator('#txtConDocumentoGestion .dx-texteditor-input').filter({ visible: true });
const btnGuardarDoc = page => page.locator('#BtnGuardarConDocumento span').filter({ hasText: 'Guardar', visible: true });
const btnEliminarDoc = page => page.locator('#PnlGestionConDocumentos span').filter({ hasText: 'Eliminar', visible: true });
const btnGuardarLinea = page => page.locator(
    '#BtnGuardarLineaConDocumentoDetalle .dx-icon.dx-icon-save, #BtnGuardarLineaConDocumentoDetalle'
).filter({ visible: true });
const inputDetalle = (page, nombre) => page.locator(`#txtConDocumento_Detalle_${nombre} .dx-texteditor-input`)
    .filter({ visible: true });
const filasDetalle = page => page.locator('#gridConDocumentos_DetalleConsulta tr.dx-data-row').filter({ visible: true });
const totalDebito = page => page.locator('#txtConDocumentoDescripcionDebito .dx-texteditor-input');
const totalCredito = page => page.locator('#txtConDocumentoDescripcionCredito .dx-texteditor-input');
const totalDiferencia = page => page.locator('#txtConDocumentoDescripcionDiferencia .dx-texteditor-input');
const btnConfirmar = page => page.locator('button.swal2-confirm, button').filter({ hasText: /^(Aceptar|Eliminar|Sí|Si)$/i, visible: true });

const aNumero = texto => Number(String(texto || '0').replace(/[^\d,.-]/g, '').replace(/\./g, '').replace(',', '.')) || 0;
const leerValor = async locator => aNumero(await locator.first().inputValue().catch(() => '0'));

async function aceptarDialogoSiExiste(page, timeout = 2000) {
    if (await existe(btnConfirmar(page), timeout)) {
        await btnConfirmar(page).first().click();
        await page.waitForTimeout(1000);
    }
}

async function elegirComprobante(page) {
    await campoComprobante(page).first().click();
    await page.waitForTimeout(1000);
    const filtro = page.locator('.dx-overlay-content .dx-texteditor-input, .dx-list-search .dx-texteditor-input')
        .filter({ visible: true });
    if (await filtro.count()) {
        await escribir(filtro.first(), COMPROBANTE);
        await page.waitForTimeout(1500);
    }
    await seleccionarOpcion(page, COMPROBANTE_TEXTO);
    await page.waitForTimeout(1000);
}

async function abrirListaDocumentos(page) {
    await abrirMovimiento(page, 'Documentos');
    // Algunas instalaciones siguen etiquetando DOCUMENTOS
    if (!(await existe(listaNuevo(page), 5000))) {
        await cerrarPestana(page).catch(() => undefined);
        await abrirMovimiento(page, 'DOCUMENTOS');
    }
    await expect(listaNuevo(page).first(), 'No apareció BtnNuevoConDocumento en Documentos Contable Happgi')
        .toBeVisible({ timeout: 20000 });
}

async function nuevoDocumento(page) {
    const icono = listaNuevo(page).locator('.dx-icon.dx-icon-add');
    if (await icono.count()) {
        await icono.first().click();
    } else {
        await listaNuevo(page).first().click();
    }
    await page.waitForTimeout(2000);
    await expect(campoComprobante(page).first(), 'No se abrió el formulario tras BtnNuevoConDocumento')
        .toBeVisible({ timeout: 15000 });
    await elegirComprobante(page);
    await expect(btnGuardarDoc(page).first(), 'No está Guardar del documento').toBeVisible({ timeout: 10000 });
    await btnGuardarDoc(page).first().click();
    await page.waitForTimeout(2500);
    await aceptarDialogoSiExiste(page);
    await expect(inputDetalle(page, 'Cuenta').first(), 'No se habilitó el detalle tras Guardar el encabezado')
        .toBeVisible({ timeout: 15000 });
}

async function elegirCuenta(page, cuenta) {
    await escribir(inputDetalle(page, 'Cuenta'), cuenta);
    await page.keyboard.press('Enter');
    await page.waitForTimeout(1500);
    const cuentaEnPopup = page.locator('.dx-popup-content, .dx-overlay-content').filter({ visible: true })
        .locator('td').filter({ hasText: new RegExp(`^\\s*${cuenta}\\s*$`) });
    if (await existe(cuentaEnPopup, 2000)) {
        await cuentaEnPopup.first().dblclick();
        await page.waitForTimeout(1000);
    }
}

async function agregarLinea(page, cuenta, debito, credito) {
    const antes = await filasDetalle(page).count();
    await elegirCuenta(page, cuenta);

    const tercero = inputDetalle(page, 'Tercero');
    if (await tercero.count()) {
        await tercero.first().click();
        await tercero.first().dblclick();
    }
    const sucursal = inputDetalle(page, 'Sucursal');
    if (await sucursal.count()) {
        await sucursal.first().dblclick();
    }
    const detalle = inputDetalle(page, 'Detalle');
    if (await detalle.count() && !(await detalle.first().getAttribute('readonly'))) {
        await escribir(detalle, DETALLE);
    }

    const campoValor = debito ? 'Debito' : 'Credito';
    const inputValor = inputDetalle(page, campoValor);
    await inputValor.first().dblclick();
    await escribir(inputValor, String(debito || credito));
    await expect(btnGuardarLinea(page).first(), 'No está BtnGuardarLineaConDocumentoDetalle')
        .toBeVisible({ timeout: 10000 });
    await btnGuardarLinea(page).first().click();
    await page.waitForTimeout(2000);
    await aceptarDialogoSiExiste(page, 1000);
    await expect.poll(() => filasDetalle(page).count(),
        { message: `No se agregó la línea (${campoValor} ${debito || credito})`, timeout: 10000 })
        .toBeGreaterThan(antes);
}

async function guardarDocumento(page) {
    await btnGuardarDoc(page).first().click();
    await page.waitForTimeout(3000);
    await aceptarDialogoSiExiste(page);
    const numero = await numeroDocumento(page).first().inputValue();
    expect(numero, 'El documento contable no quedó guardado (sin número)').toBeTruthy();
    return numero;
}

async function validarCuadrado(page, valorEsperado, momento) {
    await expect.poll(() => leerValor(totalDebito(page)),
        { message: `${momento}: el total débito no es ${valorEsperado}`, timeout: 10000 }).toBe(valorEsperado);
    expect(await leerValor(totalCredito(page)), `${momento}: el total crédito no es ${valorEsperado}`).toBe(valorEsperado);
    expect(await leerValor(totalDiferencia(page)), `${momento}: el documento no quedó cuadrado`).toBe(0);
}

async function eliminarDocumento(page) {
    await expect(btnEliminarDoc(page).first(), 'No apareció Eliminar').toBeVisible({ timeout: 10000 });
    await btnEliminarDoc(page).first().click();
    const confirmar = page.locator('button').filter({ hasText: 'Eliminar', visible: true });
    await expect(confirmar.first(), 'No pidió confirmación para eliminar').toBeVisible({ timeout: 10000 });
    await confirmar.first().click();
    await page.waitForTimeout(2000);
    await aceptarDialogoSiExiste(page);
}

async function ejecutarPruebaDocumentos(page, config) {
    await ingresarAplicacion(page, config);
    await abrirListaDocumentos(page);
    await nuevoDocumento(page);

    await agregarLinea(page, CUENTA, VALOR_1, 0);
    await agregarLinea(page, CUENTA, 0, VALOR_1);
    await validarCuadrado(page, VALOR_1, 'Al crear');
    await guardarDocumento(page);

    let eliminado = false;
    try {
        await agregarLinea(page, CUENTA, VALOR_2, 0);
        await agregarLinea(page, CUENTA, 0, VALOR_2);
        await validarCuadrado(page, VALOR_1 + VALOR_2, 'Después de modificar');
        expect(await filasDetalle(page).count(), 'El documento modificado no tiene las 4 líneas').toBe(4);
        await guardarDocumento(page);
        await eliminarDocumento(page);
        eliminado = true;
        await cerrarPestana(page);
    } finally {
        if (!eliminado) {
            await (async () => {
                if (await existe(formulario(page))) {
                    await eliminarDocumento(page);
                }
                await cerrarPestana(page);
            })().catch(() => undefined);
        }
    }
    await cerrarSesion(page);
}

test.describe('Prueba Documentos Contable - Test Happgi Contable', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiContableConfig.pagina);
    });

    test('Prueba Documentos Contable Happgi - Test Happgi Contable', async ({ page }) => {
        await ejecutarPruebaDocumentos(page, testHappgiContableConfig);
    });
});
