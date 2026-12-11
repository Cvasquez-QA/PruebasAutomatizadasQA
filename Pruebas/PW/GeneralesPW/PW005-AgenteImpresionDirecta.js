import { test, expect } from '@playwright/test';
import {
    abrirMaestros360,
    abrirMovimientos360,
    btnConfirmarDialogo,
    cerrarPestana360,
    cerrarSesion360,
    escribir,
    esVisible,
    filtrarPor,
    ingresarAplicacion,
    seleccionarOpcion,
    textoExacto,
    TERCERO,
    PRODUCTO
} from '../../../Funciones/HelpersHgi360PW.js';
import { testAdminConfig, testPosWebConfig, testGourmetConfig } from '../../../ParametrosPruebas/ParametrosPruebas.js';

/*
 * Agente de Impresión HGI con "Impresión directa" (test.hgi360.com, transacciones 01FE y 01PV).
 *
 * Revisado en el navegador el 25-nov-2026 (módulo POS, AutPos):
 *  - Maestros > Transacciones > Ver > General > "Opciones de impresión": radio #Transaccion_IntOpcionImpresion
 *    (Nueva pestaña | Impresión directa). 01FE y 01PV tienen marcada "Impresión directa". 01PV tiene "Punto Venta".
 *  - La app busca el agente en http://localhost:9080/health y https://localhost:9443/health. Si no responde,
 *    en Movimientos > Documentos al elegir la transacción sale el aviso #hgi-print-banner: "El Agente de Impresión
 *    HGI no está instalado en este equipo..." con el enlace "Instalar agente" (https://hgi360.com/descargas/HGIPrintAgent.exe).
 *    El Punto de Venta no muestra ese aviso: solo pregunta por el agente al imprimir.
 *  - Con el agente, la app manda POST /print {url: <pdf de la factura>} al agente.
 *
 * El agente se SIMULA con page.route: así la prueba no depende de lo que tenga instalado el equipo y no imprime
 * papel. Cada POST /print queda registrado en `agente.impresiones`.
 *
 * Resultados de la ejecución manual en POS (25-nov-2026):
 *  - Documentos 01FE (sin PV): envío a la DIAN correcto y "Imprimir" manda el PDF al agente. OK.
 *  - Punto de Venta 01PV (con PV): al finalizar NO manda nada al agente (abre el visor en una pestaña nueva).
 *    En el maestro, 01PV tiene "Tipo documento electrónico = 0 - No Aplica", y la app solo imprime con el agente
 *    los documentos electrónicos. La prueba "con PV" queda fallando hasta que se corrija.
 */

const TX_SIN_PV = { codigo: '01FE', texto: '01FE - PRUEBA FACTURA DE VENTA ELECTRONICA QA' };
const TX_CON_PV = { codigo: '01PV', texto: '01PV - PRUEBA FACTURA DE VENTA ELECTRONICA PV QA' };
const CAJA_PV = '10Au';
const URL_INSTALADOR = 'https://hgi360.com/descargas/HGIPrintAgent.exe';
const TEXTO_BANNER = /Agente de Impresi[oó]n HGI\s+no est[aá] instalado en este equipo/i;

/* ------------------------------ agente simulado ------------------------------ */

/**
 * instalado=false: el agente no responde (como un equipo sin agente).
 * instalado=true: responde /health y /printers, y registra cada POST /print.
 * También intercepta la descarga del instalador para no bajar el .exe real.
 */
async function simularAgente(page, { instalado }) {
    const agente = { impresiones: [], descargas: [] };
    await page.context().route(/^https?:\/\/localhost:(9080|9443)\//, async route => {
        if (!instalado) {
            return route.abort('connectionrefused');
        }
        const url = route.request().url();
        if (/\/health/.test(url)) {
            return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ status: 'ok', defaultPrinter: 'QA' }) });
        }
        if (/\/printers/.test(url)) {
            return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(['QA']) });
        }
        if (/\/print/.test(url)) {
            agente.impresiones.push(JSON.parse(route.request().postData() || '{}'));
            return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ success: true, printer: 'QA' }) });
        }
        return route.fulfill({ status: 404, body: '' });
    });
    await page.context().route(URL_INSTALADOR, async route => {
        agente.descargas.push(route.request().url());
        await route.fulfill({ status: 200, contentType: 'application/octet-stream', body: 'QA' });
    });
    return agente;
}

/** Espera hasta `ms` a que el agente reciba una impresión. */
async function esperarImpresion(page, agente, ms) {
    const inicio = Date.now();
    while (agente.impresiones.length === 0 && Date.now() - inicio < ms) {
        await page.waitForTimeout(500);
    }
    return agente.impresiones.length > 0;
}

/* -------------------------------- utilidades --------------------------------- */

const lista = page => page.locator('.dx-overlay-content').filter({ visible: true });

/** Cierra avisos informativos (p. ej. "Solo le quedan N días de la resolución"). */
async function cerrarAvisos(page, espera = 3000) {
    for (let i = 0; i < 3 && await esVisible(btnConfirmarDialogo(page), espera); i++) {
        await btnConfirmarDialogo(page).first().click();
        await page.waitForTimeout(800);
        espera = 1500;
    }
}

/** Con el formulario nuevo la app valida el tercero por defecto y abre "Validación tercero": se cancela. */
async function cerrarValidacionTercero(page) {
    const cancelar = page.locator('#Documento_ModalValidacionDIAN_BtnCancelar').filter({ visible: true });
    if (await esVisible(cancelar, 4000)) {
        await cancelar.first().click();
    }
}

/** Abre el lookup indicado, filtra y elige la opción que empieza por el código. */
async function elegirEnLookup(page, campo, filtro, codigo) {
    const opcion = lista(page).locator('.dx-list-item-content').filter({ hasText: new RegExp(`^\\s*${codigo}\\s+-`) });
    for (let intento = 0; intento < 3 && !await esVisible(opcion, 500); intento++) {
        await cerrarValidacionTercero(page);
        await page.locator(`${campo} .dx-lookup-field`).first().click();
        await page.waitForTimeout(1500);
        const buscador = lista(page).filter({ has: page.locator('.dx-list-item, .dx-list') }).locator('input.dx-texteditor-input');
        if (await esVisible(buscador, 3000)) {
            await buscador.first().pressSequentially(String(filtro));
            await page.waitForTimeout(2500);
        }
    }
    await expect(opcion.first(), `No apareció "${codigo}" en ${campo}`).toBeVisible({ timeout: 10000 });
    await opcion.first().click();
    await page.waitForTimeout(1500);
}

/* ------------------------- parámetro en Transacciones ------------------------- */

/** Maestros > Transacciones > Ver: "Impresión directa" marcada en Opciones de impresión. */
async function validarImpresionDirecta(page, tx) {
    await buscarTransaccion(page, tx.codigo);
    const fila = page.locator('[data-testid="gridTransacciones"] tr.dx-data-row')
        .filter({ has: page.locator('td').filter({ hasText: textoExacto(tx.codigo) }) });
    await expect(fila.first(), `No se encontró la transacción ${tx.codigo}`).toBeVisible({ timeout: 15000 });
    await fila.first().locator('[aria-label="Ver"]').click();

    const seccion = page.locator('#Transaccion_Seccion_OpcionImpresion');
    await expect(seccion, `No aparece "Opciones de impresión" en ${tx.codigo} (General)`).toBeVisible({ timeout: 20000 });
    const directa = page.locator('#Transaccion_IntOpcionImpresion .dx-radiobutton').filter({ hasText: 'Impresión directa' });
    await expect(directa, `${tx.codigo}: no está marcada "Impresión directa" en Opciones de impresión`)
        .toHaveClass(/dx-radiobutton-checked/);
    await page.locator('#BtnCancelarTransaccion').filter({ visible: true }).first().click();
    await page.waitForTimeout(1000);
}

async function buscarTransaccion(page, codigo) {
    const buscador = page.locator('[data-testid="gridTransacciones"] .dx-datagrid-search-panel .dx-texteditor-input');
    await expect(buscador.first(), 'No apareció el buscador de Transacciones').toBeVisible({ timeout: 60000 });
    await escribir(buscador, codigo);
    await page.waitForTimeout(2000);
}

async function validarParametroTransacciones(page) {
    await abrirMaestros360(page, 'Transacciones');
    await validarImpresionDirecta(page, TX_SIN_PV);
    await validarImpresionDirecta(page, TX_CON_PV);
    await cerrarPestana360(page);
}

/* --------------------------------- Documentos --------------------------------- */

const numeroDocumento = page => page.locator('#txtDocumento .dx-texteditor-input').first();

async function nuevoDocumento(page, tx) {
    await abrirMovimientos360(page, 'Documentos');
    await expect(page.locator('.erp-page-skeleton-toolbar').filter({ visible: true })).toHaveCount(0, { timeout: 30000 });
    await page.locator('#BtnNuevoDocumento .dx-button-content').first().click();
    await expect(page.locator('#Documento_Transaccion .dx-lookup-field').first(), 'No se abrió el formulario de documentos')
        .toBeVisible({ timeout: 15000 });
    await elegirEnLookup(page, '#Documento_Transaccion', tx.codigo, tx.codigo);
    await cerrarAvisos(page);
    await expect(page.locator('#Documento_Transaccion').first(), `No quedó la transacción ${tx.codigo}`)
        .toContainText(tx.codigo, { timeout: 10000 });
}

/** Al elegir la transacción, sin agente, sale el aviso con "Instalar agente" y descarga el instalador. */
async function validarAvisoAgente(page, agente) {
    const banner = page.locator('#hgi-print-banner');
    await expect(banner, 'No salió el aviso de que el agente de impresión no está instalado').toBeVisible({ timeout: 15000 });
    await expect(banner).toContainText(TEXTO_BANNER);
    const instalar = banner.locator('a').filter({ hasText: 'Instalar agente' });
    await expect(instalar, 'El aviso no tiene el botón "Instalar agente"').toBeVisible();
    await expect(instalar).toHaveAttribute('href', URL_INSTALADOR);

    const popup = page.context().waitForEvent('page', { timeout: 15000 }).catch(() => null);
    await instalar.click();
    const pestana = await popup;
    if (pestana) {
        await pestana.waitForLoadState('commit').catch(() => undefined);
    }
    await expect.poll(() => agente.descargas.length, {
        message: '"Instalar agente" no descargó el archivo de instalación', timeout: 15000
    }).toBeGreaterThan(0);
    if (pestana) {
        await pestana.close().catch(() => undefined);
    }
}

/** Crea la factura 01FE: tercero, encabezado, producto y cantidad 1. */
async function crearFacturaDocumentos(page) {
    await cerrarValidacionTercero(page);
    await elegirEnLookup(page, '#Documento_Tercero', TERCERO, TERCERO);
    await page.locator('#BtnGuardarDocumento_btn').filter({ visible: true }).first().click();
    await page.waitForTimeout(3000);

    const producto = page.locator('#txtDocumento_Detalle_Producto_cursor_1');
    await escribir(producto, PRODUCTO);
    await producto.press('Enter');
    await page.waitForTimeout(2500);
    await escribir(page.locator('#txtDocumento_Detalle_Cantidad_cursor_1'), '1');
    await page.locator('#txtDocumento_Detalle_Boton_1 .dx-icon-save').first().click();
    await expect.poll(async () => {
        const texto = await page.locator('#txtDocumento_Total .dx-texteditor-input').first().inputValue();
        return Number(String(texto).replace(/[$\s.]/g, '').replace(',', '.')) || 0;
    }, { message: 'El total de la factura quedó en 0', timeout: 20000 }).toBeGreaterThan(0);
    await page.locator('#BtnGuardarDocumento_btn').filter({ visible: true }).first().click();
    await page.waitForTimeout(3000);
}

/** Sin PV: DIAN > Enviar valida el envío y NO imprime solo; "Imprimir" manda el PDF al agente. */
async function enviarDianEImprimir(page, agente) {
    await page.locator('#BtnDian_btn .dx-button').first().click();
    await lista(page).locator('.dx-list-item').filter({ hasText: textoExacto('Enviar') }).first().click();
    await expect(page.locator('.erp-toast').filter({ hasText: /sincroniz[oó] correctamente a la DIAN/i }).first(),
        'La factura no se envió a la DIAN').toBeVisible({ timeout: 90000 });
    await expect(numeroDocumento(page), 'La factura no quedó con número definitivo').toHaveValue(/^[1-9]\d*$/, { timeout: 15000 });
    const numero = await numeroDocumento(page).inputValue();
    await cerrarAvisos(page); // p. ej. "Documento Contablemente Descuadrado"

    expect(agente.impresiones, `Sin PV no debe imprimir solo al enviar a la DIAN (factura ${numero})`).toHaveLength(0);
    await page.locator('#BtnImprimirDocumento_btn').filter({ visible: true }).first().click();
    expect(await esperarImpresion(page, agente, 20000), `"Imprimir" no mandó la factura ${numero} al agente`).toBeTruthy();
    expect(agente.impresiones[0].url, 'El agente no recibió el PDF de la factura').toMatch(/\.pdf(\?|$)/i);
    console.log(`Factura ${TX_SIN_PV.codigo} ${numero} enviada a la DIAN e impresa: ${agente.impresiones[0].url}`);
}

/* ------------------------------- Punto de Venta ------------------------------- */

async function abrirPuntoDeVenta(page) {
    await abrirMovimientos360(page, 'Punto de Venta');
    await expect(page.locator('#modalPuntoDeVenta_Caja .dx-lookup-field').first(), 'No apareció la selección de caja')
        .toBeVisible({ timeout: 30000 });
    await elegirEnLookup(page, '#modalPuntoDeVenta_Caja', CAJA_PV, CAJA_PV);
    await page.locator('#PuntoDeVenta_ModalSeleccionarCaja_BtnIngresar').first().click();
    if (await esVisible(btnConfirmarDialogo(page), 6000)) { // caja en operación en otra sesión
        await btnConfirmarDialogo(page).first().click();
    }
    await expect(page.locator('#PuntoDeVenta_Transaccion').first(), 'No abrió el Punto de Venta').toBeVisible({ timeout: 30000 });
    await page.waitForTimeout(2000);
}

const totalPV = async page => {
    const texto = await page.locator('#PuntoDeVenta_Total').first().innerText();
    return Number(String(texto).replace(/[$\s.]/g, '').replace(',', '.')) || 0;
};

/** Vende el producto en el Punto de Venta con 01PV y finaliza con "Finalizar" (imprime). */
async function venderYFinalizarPV(page) {
    await elegirEnLookup(page, '#PuntoDeVenta_Transaccion', TX_CON_PV.codigo, TX_CON_PV.codigo);
    await cerrarAvisos(page);

    // La línea queda deshabilitada hasta guardar el encabezado
    const linea = page.locator('#txtPuntoDeVenta_Detalle_Producto_1');
    if (await linea.evaluate(n => n.className.includes('dx-state-disabled'))) {
        await page.locator('#PuntoDeVenta_BtnGuardarDocumento').first().click();
        await expect(linea, 'La línea del Punto de Venta no se habilitó').not.toHaveClass(/dx-state-disabled/, { timeout: 15000 });
        await page.waitForTimeout(1500);
    }
    const totalAntes = await totalPV(page);

    const producto = linea.locator('input.dx-texteditor-input');
    await producto.click();
    const buscadorF4 = page.locator('#gridF4Productos').filter({ visible: true });
    if (await esVisible(buscadorF4, 2000)) {
        await escribir(buscadorF4.locator('.dx-datagrid-search-panel input.dx-texteditor-input'), PRODUCTO);
        await page.waitForTimeout(2000);
        await page.keyboard.press('Enter');
    } else {
        await producto.pressSequentially(PRODUCTO);
        await producto.press('Enter');
    }
    await page.waitForTimeout(2500);
    const cantidad = page.locator('#txtPuntoDeVenta_Detalle_Cantidad_1 input.dx-texteditor-input');
    await cantidad.click({ clickCount: 3 });
    await cantidad.pressSequentially('1');
    await page.locator('#txtPuntoDeVenta_Detalle_Boton_1').click();
    await expect.poll(() => totalPV(page), { message: 'No se grabó la línea del producto', timeout: 20000 })
        .toBeGreaterThan(totalAntes);

    // Pago en efectivo por el total
    await page.locator('#PuntoDeVenta_BtnPago').filter({ visible: true }).first().click();
    const modal = page.locator('#PuntoDeVenta_ModalPagoDocumento').filter({ visible: true });
    await expect(modal, 'No abrió el modal de pago').toBeVisible({ timeout: 15000 });
    const totalPago = await modal.locator('#PuntoDeVenta_ModalPagoDocumento_PagoTotal').innerText();
    await page.locator('#txtPuntoDeVentaPagoPos_Detalle_FPago_cursor_1_tarjeta').click();
    const efectivo = page.locator('#PuntoDeVenta_modal_F4_FormaPago tr.dx-data-row').filter({ hasText: /^\s*1\s+Efectivo\s*$/ });
    await expect(efectivo.first(), 'No apareció la forma de pago 1 Efectivo').toBeVisible({ timeout: 10000 });
    await efectivo.first().locator('td').nth(1).dblclick();
    const valor = page.locator('#txtPuntoDeVentaPagoPos_Detalle_Valor_cursor_1 input.dx-texteditor-input');
    await valor.click({ clickCount: 3 });
    await valor.pressSequentially(String(Math.round(Number(totalPago.replace(/[$\s.]/g, '').replace(',', '.')))));
    await valor.press('Enter');
    await expect(modal.locator('#PuntoDeVenta_ModalPagoDocumento_CambioPos'), 'El pago no cubre el total')
        .toHaveText(/^\s*0,00\s*$/, { timeout: 10000 });

    await page.locator('#PuntoDeVenta_ModalPagoDocumento_BtnAceptar').click(); // Finalizar (imprime)
    await expect(modal, 'El documento no se finalizó').toBeHidden({ timeout: 90000 });
}

/** Con PV: al finalizar envía a la DIAN e imprime automáticamente con el agente. */
async function validarFinalizarConPV(page, agente) {
    const dian = page.locator('.erp-toast').filter({ hasText: /sincroniz[oó] correctamente a la DIAN/i });
    const sw = page.locator('.swal2-popup').filter({ visible: true });
    const enviada = await esVisible(dian, 60000);
    let mensaje = '';
    if (!enviada && await esVisible(sw, 1000)) {
        mensaje = (await sw.first().innerText()).replace(/\s+/g, ' ');
    }
    const impreso = await esperarImpresion(page, agente, 20000);
    await cerrarAvisos(page, 1000);
    expect(enviada, `Con PV no se envió a la DIAN al finalizar. ${mensaje}`).toBeTruthy();
    expect(impreso, 'Con PV + Impresión directa: al finalizar no imprimió automáticamente (no llegó nada al agente)').toBeTruthy();
    expect(agente.impresiones[0].url, 'El agente no recibió el PDF de la factura').toMatch(/\.pdf(\?|$)/i);
}

async function salirPuntoDeVenta(page) {
    const salir = page.locator('#PuntoDeVenta_BtnSalir').filter({ visible: true });
    if (await esVisible(salir, 3000)) {
        await salir.first().click();
        await cerrarAvisos(page, 3000);
    }
}

/* ----------------------------------- pruebas ---------------------------------- */

const MODULOS = [
    { nombre: 'Admin', config: testAdminConfig },
    { nombre: 'Pos', config: testPosWebConfig },
    { nombre: 'PosGourmet', config: testGourmetConfig }
];

test.describe('PW005 Agente de impresión - Impresión directa 01FE / 01PV - Test Hgi360', () => {
    test('Parámetro Impresión directa en Transacciones 01FE y 01PV - Admin', async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
        await ingresarAplicacion(page, testAdminConfig);
        await validarParametroTransacciones(page);
        await cerrarSesion360(page);
    });

    for (const { nombre, config } of MODULOS) {
        test(`Mensaje "Instalar agente" al elegir 01FE en Documentos - ${nombre}`, async ({ page }) => {
            const agente = await simularAgente(page, { instalado: false });
            await page.goto(config.pagina);
            await ingresarAplicacion(page, config);
            await nuevoDocumento(page, TX_SIN_PV);
            await validarAvisoAgente(page, agente);
            await cerrarPestana360(page);
            await cerrarAvisos(page, 2000);
            await cerrarSesion360(page);
        });
    }

    for (const { nombre, config } of MODULOS.filter(m => m.nombre !== 'PosGourmet')) {
        test(`Sin PV (01FE) - envía a la DIAN e Imprimir manda al agente - ${nombre}`, async ({ page }) => {
            const agente = await simularAgente(page, { instalado: true });
            await page.goto(config.pagina);
            await ingresarAplicacion(page, config);
            await nuevoDocumento(page, TX_SIN_PV);
            await crearFacturaDocumentos(page);
            await enviarDianEImprimir(page, agente);
            await cerrarPestana360(page);
            await cerrarAvisos(page, 2000);
            await cerrarSesion360(page);
        });

        test(`Con PV (01PV) - al finalizar envía a la DIAN e imprime automáticamente - ${nombre}`, async ({ page }) => {
            const agente = await simularAgente(page, { instalado: true });
            await page.goto(config.pagina);
            await ingresarAplicacion(page, config);
            await abrirPuntoDeVenta(page);
            try {
                await venderYFinalizarPV(page);
                await validarFinalizarConPV(page, agente);
            } finally {
                await salirPuntoDeVenta(page).catch(() => undefined);
                await cerrarSesion360(page).catch(() => undefined);
            }
        });
    }
});
