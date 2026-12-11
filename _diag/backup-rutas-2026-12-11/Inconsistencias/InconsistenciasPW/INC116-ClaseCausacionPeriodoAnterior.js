import { test, expect } from '@playwright/test';
import {
    abrirCambioPeriodo360,
    abrirMovimientos360,
    cerrarPestana360,
    cerrarSesion360,
    escribirFecha360,
    filtrarPor,
    guardarPeriodo360,
    ingresarAplicacion,
    leerPeriodoEncabezado360,
    TERCERO,
    escribir,
    existe
} from '../../Funciones/HelpersHgi360PW.js';
import { testAdminConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * INC116 - Causación creada en un periodo anterior conserva la clase.
 *  1. Cambia al periodo anterior al de trabajo.
 *  2. Crea una causación "09 - CAJA MENOR" con la clase 01 y una línea.
 *  3. Vuelve al periodo de trabajo, consulta la causación por número y valida que tenga la clase 01.
 * Al final elimina la causación y deja el periodo de trabajo original.
 */

const TX_CAUSACION = '09';
const CLASE = '01';
const SUCURSAL = '0';
const FILTRO_SUCURSAL = 'GENERAL';
const CUENTA = '11050501';
const DETALLE = 'pruebaINC116';
const VALOR = '1000';

const referenciaUnica = () => `QA${String(Date.now()).slice(-10)}`;

const periodoAnterior = ({ periodo, anio }) => {
    const p = parseInt(periodo, 10);
    return p > 1
        ? { periodo: String(p - 1), anio: String(anio) }
        : { periodo: '12', anio: String(parseInt(anio, 10) - 1) };
};

const fechaDelPeriodo = ({ periodo, anio }) => `${anio}-${String(periodo).padStart(2, '0')}-15`;

async function idFechaCausacion(page) {
    return page.evaluate(() => {
        const cajas = Array.from(document.querySelectorAll('.dx-datebox[id]'))
            .filter(caja => caja.getClientRects().length && !/Venc/i.test(caja.id));
        const conFecha = cajas.find(caja => /Fecha/i.test(caja.id));
        return (conFecha || cajas[0] || {}).id || '';
    });
}

async function cambiarPeriodo(page, { periodo, anio }) {
    await abrirCambioPeriodo360(page);
    await guardarPeriodo360(page, periodo, anio);
}

async function elegirEnLookup(page, lookup, filtro, codigo) {
    const opcionCodigo = page.locator('.dx-overlay-content').filter({ visible: true })
        .locator('.dx-item-content').filter({ hasText: new RegExp(`^\\s*${codigo} -`) });
    await page.locator(`${lookup} .dx-lookup-field`).click();
    await filtrarPor(page, filtro);
    await expect(opcionCodigo.first(), `No apareció la opción "${codigo} - ..." en ${lookup}`).toBeAttached({ timeout: 10000 });
    await opcionCodigo.first().click();
}

async function abrirCausaciones(page) {
    await abrirMovimientos360(page, 'Causaciones');
    await expect(page.locator('.erp-page-skeleton-toolbar').filter({ visible: true })).toHaveCount(0, { timeout: 20000 });
}

async function nuevaCausacion(page) {
    await page.locator('#BtnNuevoCausacionConsulta').click({ timeout: 15000 });
    await expect(page.locator('#Causacion_Transaccion .dx-lookup-field'), 'No se abrió el formulario de causaciones')
        .toBeVisible({ timeout: 15000 });
    await elegirEnLookup(page, '#Causacion_Transaccion', TX_CAUSACION, TX_CAUSACION);
}

async function guardarEncabezado(page) {
    const numeroCausacion = page.locator('#txtDocumentoCausacion .dx-texteditor-input');
    const toastYaExiste = page.locator('.erp-toast').filter({ hasText: 'ya existe' }).filter({ visible: true });

    for (let intento = 1; intento <= 3; intento++) {
        await escribir(page.locator('#txtDocumentoCausacion_Referencia .dx-texteditor-input'), referenciaUnica());
        await page.locator('#BtnGuardarCausacion').click();
        await page.waitForTimeout(3000);
        if (await numeroCausacion.inputValue()) {
            return;
        }
        if (!await existe(toastYaExiste.first())) {
            break;
        }
    }
    const aviso = page.locator('.erp-toast, .swal2-popup, .erp-form-error__text').filter({ visible: true });
    let detalle = '';
    if (await existe(aviso.first())) {
        detalle = `: ${(await aviso.first().innerText()).replace(/\s+/g, ' ').trim()}`;
    }
    expect(await numeroCausacion.inputValue(), `La causación no quedó guardada en el periodo anterior${detalle}`).toBeTruthy();
}

async function agregarLinea(page) {
    const cuentaEnPopup = page.locator('.dx-popup-content').filter({ visible: true }).locator('td')
        .filter({ hasText: new RegExp(`^\\s*${CUENTA}\\s*$`) });
    await page.locator('#txtCausacion_Detalle_Cuenta_cursor_1 [aria-label="Buscar"]').click();
    await expect(cuentaEnPopup.first(), `No apareció la cuenta ${CUENTA} en el buscador`).toBeAttached({ timeout: 10000 });
    await cuentaEnPopup.first().dblclick();
    await page.waitForTimeout(2000);
    await escribir(page.locator('#txtdocumento_detalle_causacion_cursor_1 .dx-texteditor-input'), DETALLE);
    await page.keyboard.press('Enter');
    await escribir(page.locator('#txtdocumento_detalle_causacion_Valor_cursor_1 .dx-texteditor-input'), VALOR);
    await page.keyboard.press('Enter');
    await page.waitForTimeout(1000);
    await page.locator('#txtdocumento_detalle_causacion_Boton_1').click();
    await page.waitForTimeout(3000);
}

async function cargarCausacion(page, numero) {
    const numeroCausacion = page.locator('#txtDocumentoCausacion .dx-texteditor-input');
    await nuevaCausacion(page);
    await escribir(numeroCausacion, numero);
    await page.keyboard.press('Enter');
    await page.waitForTimeout(3000);
    return existe(page.locator('#Causacion_Tercero').filter({ hasText: TERCERO }).first(), 10000);
}

async function eliminarCausacionAbierta(page) {
    const btnConfirmarDialogo = page.locator('button.swal2-confirm').filter({ visible: true });
    const toastEliminado = page.locator('.erp-toast').filter({ hasText: 'eliminado' }).filter({ visible: true });
    await page.locator('#BtnEliminarCausacion').click();
    if (await existe(btnConfirmarDialogo.first(), 10000)) {
        await btnConfirmarDialogo.first().click();
    }
    return existe(toastEliminado.first(), 10000);
}

async function ejecutarPrueba(page, config) {
    const claseCausacion = page.locator('#Causacion_Clase .dx-lookup-field');
    const numeroCausacion = page.locator('#txtDocumentoCausacion .dx-texteditor-input');

    await ingresarAplicacion(page, config);
    const original = await leerPeriodoEncabezado360(page);
    const anterior = periodoAnterior(original);
    let enAnterior = false;
    let numero = '';
    let eliminada = false;
    let claseConsultada = '';
    let cargada = false;

    try {
        await cambiarPeriodo(page, anterior);
        enAnterior = true;

        await abrirCausaciones(page);
        await nuevaCausacion(page);
        await elegirEnLookup(page, '#Causacion_Tercero', TERCERO, TERCERO);
        await elegirEnLookup(page, '#Causacion_Clase', CLASE, CLASE);
        await elegirEnLookup(page, '#Causacion_Sucursal', FILTRO_SUCURSAL, SUCURSAL);
        const idFecha = await idFechaCausacion(page);
        expect(idFecha, 'No se encontró el campo Fecha de la causación').toBeTruthy();
        await escribirFecha360(page, `#${idFecha}`, fechaDelPeriodo(anterior));
        await guardarEncabezado(page);
        numero = await numeroCausacion.inputValue();
        await agregarLinea(page);
        await expect(claseCausacion).toHaveText(new RegExp(`^\\s*${CLASE} -`), { timeout: 5000 });
        await cerrarPestana360(page);

        await cambiarPeriodo(page, original);
        enAnterior = false;
        await abrirCausaciones(page);
        cargada = await cargarCausacion(page, numero);
        if (cargada) {
            claseConsultada = (await claseCausacion.innerText()).replace(/\s+/g, ' ').trim();
            eliminada = await eliminarCausacionAbierta(page);
        }
        await cerrarPestana360(page);
    } finally {
        if (numero && !eliminada) {
            if (!enAnterior) {
                await cambiarPeriodo(page, anterior);
                enAnterior = true;
            }
            await abrirCausaciones(page);
            if (await cargarCausacion(page, numero)) {
                eliminada = await eliminarCausacionAbierta(page);
            }
            await cerrarPestana360(page);
        }
        if (enAnterior) {
            await cambiarPeriodo(page, original);
        }
    }

    expect(cargada, `No se pudo consultar la causación ${numero} desde el periodo ${original.periodo} de ${original.anio}`).toBeTruthy();
    expect(claseConsultada).toMatch(new RegExp(`^${CLASE} -`));
    expect(eliminada, `No se pudo eliminar la causación ${numero}`).toBeTruthy();
    await cerrarSesion360(page);
}

test.describe('INC116 Clase causación periodo anterior - Test Hgi360 Admin', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('INC116 Clase causación periodo anterior - Test Hgi360 Admin', async ({ page }) => {
        await ejecutarPrueba(page, testAdminConfig);
    });
});