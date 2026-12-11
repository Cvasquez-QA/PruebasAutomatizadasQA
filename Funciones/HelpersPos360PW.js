import { expect } from '@playwright/test';
import {
    abrirMovimientos360,
    cerrarPestana360,
    elegirEnLookup360,
    filtrarPor,
    escaparRegex,
    textoExacto,
    existe,
    escribir
} from './HelpersHgi360PW.js';
import { numeroDesdeTexto } from './HelpersDocumentos360PW.js';

/**
 * Punto de Venta y Movimientos de Caja en test.hgi360.com (React), módulo POS.
 * Versión Playwright de HelpersPos360.js: las funciones reciben `page` en lugar de `t`; las que leían el DOM
 * sin `t` (leerTotalPV, leerPagoPV, leerSesionesCaja360, cajaEstaAbierta360) reciben `page` como primer parámetro.
 *
 * Revisado en el navegador con AutPos, caja 10 (19-oct-2026):
 *  - Movimientos > Punto de Venta abre el modal de caja: #modalPuntoDeVenta_Caja (lookup) e
 *    #PuntoDeVenta_ModalSeleccionarCaja_BtnIngresar. Si la caja quedó abierta en otra sesión sale
 *    "La caja se encuentra en operación por... ¿Deseas cerrar la operación?" (button.swal2-confirm).
 *  - La pantalla se abre a pantalla completa (sin encabezado). Transacción #PuntoDeVenta_Transaccion,
 *    total #PuntoDeVenta_Total. Hay un documento temporal (número negativo) que se reutiliza entre
 *    entradas, por eso las validaciones se hacen sobre la diferencia del total. La línea de captura está
 *    deshabilitada hasta pulsar Guardar (#PuntoDeVenta_BtnGuardarDocumento) en el encabezado.
 *  - Línea: #txtPuntoDeVenta_Detalle_Producto_1 + Enter (carga el precio, cantidad en 0 y foco
 *    a Descripción), #txtPuntoDeVenta_Detalle_Cantidad_1 y botón #txtPuntoDeVenta_Detalle_Boton_1
 *    (sin "_cursor", a diferencia de Documentos; ver campoLineaPV).
 *  - Pago: #PuntoDeVenta_BtnPago > modal #PuntoDeVenta_ModalPagoDocumento (total en _PagoTotal).
 *    Forma de pago: botón #txtPuntoDeVentaPagoPos_Detalle_FPago_cursor_1_tarjeta abre
 *    "Seleccionar forma de pago" (doble clic en la fila Efectivo); valor
 *    #txtPuntoDeVentaPagoPos_Detalle_Valor_cursor_1 + Enter.
 *    Finalizar (#..._BtnAceptar) abre el PDF de la factura en la misma pestaña; por eso se usa
 *    #PuntoDeVenta_ModalPagoDocumento_BtnNoImprimir. #..._BtnCancelar cierra el modal sin pagar.
 *    Pagos registrados: grid #PuntoDeVenta_ModalPagoDocumento_gridMovimientos (acciones Editar / Eliminar);
 *    popup de formas de pago #PuntoDeVenta_modal_F4_FormaPago; Recibido _RecibidoPos y Cambio _CambioPos.
 *  - #PuntoDeVenta_BtnEliminarDocumento (Eliminar + confirmar) borra el temporal: "Documento eliminado con éxito".
 *    Si tiene pagos sale "No se puede eliminar el documento porque tiene pagos": hay que borrar antes los pagos.
 *  - #PuntoDeVenta_BtnSalir cierra la pestaña del POS y vuelve a mostrar el encabezado
 *    (no hace falta cerrarPestana360 después).
 *  - Movimientos de Caja: caja #txtMovimientosCaja_StrIdCaja (lookup), #BtnActualizarCajaMov,
 *    #BtnAbrirCajaMov, #BtnRetiroParcialMov, #BtnCerrarCajaMov y grid #gridMovimientosCaja
 *    (Desde, Hasta, Caja, Fecha de apertura, ..., Base, Ventas, Retiros, Saldo, Estado).
 */

export const CAJA_PV = '10Au - Caja Automatizacion';
export const CODIGO_CAJA_PV = '10Au';
export const TX_PV_FILTRO = '0101';
export const TX_PV = '0101 - PRUEBA FACTURA PV';
export const PRODUCTO_PV = '010203';

// Clase de DevExtreme de un control deshabilitado (para toHaveClass)
const CLASE_DESHABILITADO = /(^|\s)dx-state-disabled(\s|$)/;

const confirmar = page => page.locator('button.swal2-confirm').filter({ visible: true });
const opciones = page => page.locator('.dx-overlay-content').filter({ visible: true }).locator('.dx-item-content');
/**
 * Campo de la línea de captura. En Documentos el input es #txtDocumento_Detalle_<Campo>_cursor_1, pero en el
 * Punto de Venta el input no lleva "_cursor" (#txtPuntoDeVenta_Detalle_<Campo>_1). Se aceptan las dos formas
 * (el id puede estar en el input o en su contenedor).
 */
const campoLineaPV = (page, campo, prefijo = 'txtPuntoDeVenta_Detalle') => page.locator(
    `input#${prefijo}_${campo}_cursor_1, #${prefijo}_${campo}_cursor_1 input.dx-texteditor-input, ` +
    `input#${prefijo}_${campo}_1, #${prefijo}_${campo}_1 input.dx-texteditor-input`
).filter({ visible: true }).first();
const productoPV = page => campoLineaPV(page, 'Producto');
const cantidadPV = page => campoLineaPV(page, 'Cantidad');
const valorPagoPV = page => campoLineaPV(page, 'Valor', 'txtPuntoDeVentaPagoPos_Detalle');
const modalPago = page => page.locator('#PuntoDeVenta_ModalPagoDocumento').filter({ visible: true });

/** true si el primer elemento del locator tiene la clase dx-state-disabled. */
const estaDeshabilitado = locator => locator.first().evaluate(el => el.classList.contains('dx-state-disabled'));

/** Valor numérico de un control (input de dx o texto). */
async function leerNumero(page, selector) {
    const sel = page.locator(selector).first();
    const input = page.locator(selector).locator('.dx-texteditor-input');
    if (await existe(input)) {
        return numeroDesdeTexto(await input.first().inputValue());
    }
    const valor = await sel.evaluate(el => ('value' in el ? el.value : undefined));
    if (valor !== undefined && valor !== null && String(valor).trim() !== '') {
        return numeroDesdeTexto(valor);
    }
    return numeroDesdeTexto(await sel.innerText());
}

/** Total actual del documento del Punto de Venta. */
export const leerTotalPV = page => leerNumero(page, '#PuntoDeVenta_Total');

/**
 * Elige una caja en el lookup abierto. La lista solo muestra las primeras cajas (la 10Au no sale sin filtrar),
 * por eso primero se escribe el código en el buscador del lookup.
 */
async function elegirCaja(page, caja) {
    const codigo = String(caja).split(' - ')[0].trim();
    const buscador = page.locator('.dx-overlay-content').filter({ visible: true }).locator('input.dx-texteditor-input');
    if (await existe(buscador, 5000)) {
        await escribir(buscador.first(), codigo);
        await page.waitForTimeout(2500);
    }
    const opcion = page.locator('.dx-overlay-content').filter({ visible: true }).locator('.dx-list-item')
        .filter({ hasText: new RegExp(`^\\s*${escaparRegex(codigo)}\\s+-`) });
    await expect(opcion.first(), `No apareció la caja "${caja}" en la lista`).toBeAttached({ timeout: 10000 });
    await opcion.first().click();
}

/** Abre Movimientos > Punto de Venta con la caja indicada. */
export async function abrirPuntoDeVenta360(page, caja = CAJA_PV) {
    await abrirMovimientos360(page, 'Punto de Venta');
    const lookupCaja = page.locator('#modalPuntoDeVenta_Caja .dx-lookup-field').first();
    await expect(lookupCaja, 'No apareció la selección de caja del Punto de Venta').toBeVisible({ timeout: 20000 });
    await lookupCaja.click();
    await elegirCaja(page, caja);
    await page.locator('#PuntoDeVenta_ModalSeleccionarCaja_BtnIngresar').first().click();

    // La caja puede estar en operación por otra sesión: se cierra esa operación y se sigue
    if (await existe(confirmar(page), 6000)) {
        await confirmar(page).first().click();
    }
    await expect(page.locator('#PuntoDeVenta_Transaccion').first(), 'No abrió la pantalla del Punto de Venta')
        .toBeVisible({ timeout: 30000 });
    await page.waitForTimeout(2000);
}

/** Elige la transacción del Punto de Venta. */
export async function elegirTransaccionPV(page, filtro = TX_PV_FILTRO, texto = TX_PV) {
    // 03-nov-2026: a veces el primer clic llega antes de que el lookup esté listo y la lista no se abre
    const lista = page.locator('.dx-overlay-content').filter({ visible: true });
    const campo = page.locator('#PuntoDeVenta_Transaccion .dx-lookup-field').first();
    for (let intento = 0; intento < 3 && !await existe(lista.locator('.dx-list-item, .dx-item-content')); intento++) {
        await expect(campo, 'No se ve el campo Transacción del Punto de Venta').toBeVisible({ timeout: 20000 });
        await campo.click();
        await page.waitForTimeout(1500);
    }
    if (await existe(lista.locator('.dx-texteditor-input'), 5000)) {
        await filtrarPor(page, filtro);
    }
    const opcion = opciones(page).filter({ hasText: texto });
    await expect(opcion.first(), `No aparece la transacción ${texto} en la lista`).toBeAttached({ timeout: 10000 });
    await opcion.first().click();
    await page.waitForTimeout(2000);
    await expect(page.locator('#PuntoDeVenta_Transaccion').filter({ hasText: texto.split(' - ')[0] }).first(),
        `No quedó la transacción ${texto}`).toBeAttached({ timeout: 10000 });
}

export const TX_NOTA_PV_FILTRO = 'NOTA';
export const TX_NOTA_PV = '85 - NOTA CREDITO PUNTO DE VENTA';

/**
 * Elige la nota crédito 85 y valida que ofrezca la 0101 como "Transacción de referencia".
 * Se hace antes de crear documentos de referencia: una factura pagada no se puede borrar.
 */
export async function validarReferenciaNotaPV(page) {
    await elegirTransaccionPV(page, TX_NOTA_PV_FILTRO, TX_NOTA_PV);
    await page.locator('#PuntoDeVenta_transaccion_ref .dx-lookup-field').first().click();
    const buscador = page.locator('.dx-overlay-content').filter({ visible: true }).locator('.dx-texteditor-input');
    if (await existe(buscador, 5000)) {
        await escribir(buscador, TX_PV_FILTRO);
        await page.waitForTimeout(2000);
    }
    const opcion = page.locator('.dx-overlay-content').filter({ visible: true }).locator('.dx-list-item')
        .filter({ hasText: TX_PV_FILTRO });
    const disponible = await existe(opcion, 8000);
    await page.keyboard.press('Escape');
    await page.waitForTimeout(800);
    expect(disponible, `La nota ${TX_NOTA_PV} no ofrece la transacción ${TX_PV} como referencia ("Transacción de referencia" sin datos)`)
        .toBeTruthy();
}

/**
 * Nota crédito 85 con referencia a un documento 0101 (factura o temporal) y valida que carguen sus líneas.
 * En el ERP React la referencia va antes de guardar el encabezado: sin ella, Guardar responde "El documento 0 no existe".
 */
export async function crearNotaCreditoPV(page, numeroReferencia, tercero = '811021438 - HGI S.A.S') {
    const aviso = page.locator('.swal2-popup').filter({ visible: true });
    const atenderAviso = async paso => {
        if (!await existe(aviso, 4000)) {
            return;
        }
        const texto = (await aviso.first().innerText()).replace(/\s+/g, ' ').trim();
        expect(/no existe|debes?|error|no se puede|inv[aá]lid/i.test(texto), `${paso}: el ERP respondió "${texto}"`).toBeFalsy();
        await confirmar(page).first().click();
        await page.waitForTimeout(1500);
    };
    await elegirTransaccionPV(page, TX_NOTA_PV_FILTRO, TX_NOTA_PV);
    await elegirEnLookup360(page, '#PuntoDeVenta_Tercero', tercero, 'hgi');
    await elegirEnLookup360(page, '#PuntoDeVenta_NotasDIAN', '6 - Otros');
    await elegirEnLookup360(page, '#PuntoDeVenta_transaccion_ref', TX_PV, TX_PV_FILTRO);
    await escribir(page.locator('#PuntoDeVenta_documento_ref .dx-texteditor-input'), String(numeroReferencia));
    const cargarReferencia = page.locator('#PuntoDeVenta_documento_ref .dx-icon-arrowdown').filter({ visible: true });
    if (await existe(cargarReferencia)) {
        await cargarReferencia.first().click();
        await atenderAviso(`Cargar el documento de referencia ${numeroReferencia}`);
    }
    await page.locator('#PuntoDeVenta_BtnGuardarDocumento').filter({ visible: true }).first().click();
    await atenderAviso('Guardar el encabezado de la nota crédito');
    await expect(page.locator('.erp-toast[data-type="error"]').filter({ visible: true }),
        'El ERP mostró un error al guardar la nota crédito').toHaveCount(0, { timeout: 3000 });
    await esperarTotalPV(page, total => total !== 0,
        `No se cargaron en la nota crédito las líneas del documento ${numeroReferencia}`, 20000);
}

/** Cierra un aviso abierto (tapa los botones del Punto de Venta). */
export async function cerrarAvisoPV(page) {
    if (await existe(confirmar(page))) {
        await confirmar(page).first().click();
        await page.waitForTimeout(1000);
    }
}

/** Espera hasta que el total cumpla la condición. */
export async function esperarTotalPV(page, cumple, mensaje, espera = 15000) {
    const inicio = Date.now();
    let total = await leerTotalPV(page);
    while (!cumple(total) && Date.now() - inicio < espera) {
        await page.waitForTimeout(500);
        total = await leerTotalPV(page);
    }
    expect(cumple(total), `${mensaje} (total actual: ${total})`).toBeTruthy();
    return total;
}

const contenedorProductoPV = page => page.locator('#txtPuntoDeVenta_Detalle_Producto_1').first();
// Revisado el 23-oct-2026: al hacer clic en el Producto VACÍO se abre el buscador "Productos" (F4,
// #modal_F4_Productos / #gridF4Productos) y lo que se escribe cae en su "Buscar...". Enter en ese buscador
// carga el producto en la línea.
const buscadorProductosF4 = page => page.locator('#gridF4Productos').filter({ visible: true });

/**
 * Carga el documento temporal de la caja: la línea de captura queda deshabilitada y el Total en 0 hasta
 * pulsar Guardar en el encabezado (revisado el 23-oct-2026). Solo después se ven las líneas y el total reales.
 */
export async function prepararTemporalPV(page) {
    await expect(contenedorProductoPV(page), 'No se ve la línea de captura del Punto de Venta').toBeAttached({ timeout: 15000 });
    if (await estaDeshabilitado(contenedorProductoPV(page))) {
        await page.locator('#PuntoDeVenta_BtnGuardarDocumento').filter({ visible: true }).first().click();
        await expect(contenedorProductoPV(page),
            'La línea del Punto de Venta sigue deshabilitada después de guardar el encabezado')
            .not.toHaveClass(CLASE_DESHABILITADO, { timeout: 15000 });
        await page.waitForTimeout(1500); // el total del temporal se pinta después de habilitar la línea
    }
    return leerTotalPV(page);
}

/** Escribe el producto en la línea; si se abre el buscador F4, lo busca allí y lo elige con Enter. */
async function escribirProductoPV(page, producto) {
    await productoPV(page).click();
    if (await existe(buscadorProductosF4(page), 2000)) {
        const buscar = buscadorProductosF4(page).locator('.dx-datagrid-search-panel input.dx-texteditor-input');
        const fila = buscadorProductosF4(page).locator('tr.dx-data-row td').filter({ hasText: textoExacto(String(producto)) });
        await escribir(buscar, String(producto));
        await expect(fila.first(), `El buscador de productos no encontró ${producto}`).toBeAttached({ timeout: 10000 });
        await page.keyboard.press('Enter');
        await expect(buscadorProductosF4(page), 'No se cerró el buscador de productos').toHaveCount(0, { timeout: 10000 });
    } else {
        await escribir(productoPV(page), String(producto));
        await page.keyboard.press('Enter');
    }
    // La línea muestra el código en mayúsculas (pp01 -> PP01)
    await expect(productoPV(page), `No quedó el producto ${producto} en la línea`)
        .toHaveValue(new RegExp(`^${escaparRegex(String(producto))}$`, 'i'), { timeout: 10000 });
}

/**
 * Deja el documento temporal limpio antes de la prueba. Si quedó algo de una corrida anterior (líneas o pagos),
 * borra los pagos y luego el temporal. Sin esto el pago sale "Ya existe un pago con esta forma de pago".
 */
export async function limpiarTemporalPV(page) {
    const total = await prepararTemporalPV(page);
    if (total === 0) {
        return;
    }
    await abrirPagoPV(page);
    if (await filasPago(page).count() > 0) {
        await eliminarPagosPV(page);
    }
    await cancelarPagoPV(page);
    await eliminarTemporalPV(page);
}

/** Vende un producto: lo escribe, pone la cantidad y graba la línea. Devuelve el total nuevo. */
export async function agregarProductoPV(page, producto = PRODUCTO_PV, cantidad = '1') {
    const totalAntes = await prepararTemporalPV(page);
    await escribirProductoPV(page, producto);
    // La app carga el producto (~1 s), deja la cantidad en 0 y pasa el foco a la descripción
    await expect(productoPV(page), `No terminó de cargar el producto ${producto}`).not.toBeFocused({ timeout: 10000 });
    await escribir(cantidadPV(page), String(cantidad));
    await page.locator('#txtPuntoDeVenta_Detalle_Boton_1').filter({ visible: true }).first().click();
    // El aviso "Documento guardado con éxito" dura poco: se valida con el total (tarda 3-6 s en actualizarse)
    return esperarTotalPV(page, total => total > totalAntes, `No se grabó la línea del producto ${producto} (el total no aumentó)`);
}

/** Paga en efectivo el total y finaliza sin imprimir. Devuelve el valor pagado. */
export async function pagarEfectivoPV(page) {
    // Misma selección de "1 Efectivo" que registrarPagoEfectivoPV: el selector anterior
    // ('tr.dx-data-row' con texto Efectivo) también encontraba filas de la grid de pagos.
    const { total: totalPago, recibido } = await registrarPagoEfectivoPV(page);
    expect(recibido, `Lo recibido (${recibido}) no cubre el total (${totalPago})`).toEqual(totalPago);
    await page.locator('#PuntoDeVenta_ModalPagoDocumento_BtnNoImprimir').first().click();
    await expect(modalPago(page), 'El documento no se finalizó').toHaveCount(0, { timeout: 60000 });
    await page.waitForTimeout(2000);
    if (await existe(confirmar(page), 3000)) {
        await confirmar(page).first().click();
    }
    return totalPago;
}

const gridPagos = page => page.locator('#PuntoDeVenta_ModalPagoDocumento_gridMovimientos');
const filasPago = page => gridPagos(page).locator('tr.dx-data-row');

/** Abre el modal de pago (si no está abierto). */
export async function abrirPagoPV(page) {
    if (!await existe(modalPago(page))) {
        await page.locator('#PuntoDeVenta_BtnPago').filter({ visible: true }).first().click({ timeout: 10000 });
    }
    await expect(modalPago(page).first(), 'No abrió el modal de pago').toBeAttached({ timeout: 15000 });
}

/** Valores del modal de pago: { total, recibido, cambio }. */
export async function leerPagoPV(page) {
    return {
        total: await leerNumero(page, '#PuntoDeVenta_ModalPagoDocumento_PagoTotal'),
        recibido: await leerNumero(page, '#PuntoDeVenta_ModalPagoDocumento_RecibidoPos'),
        cambio: await leerNumero(page, '#PuntoDeVenta_ModalPagoDocumento_CambioPos')
    };
}

/** Cierra el modal de pago con Cancelar (no paga ni envía a la DIAN) y acepta el aviso si aparece. */
export async function cancelarPagoPV(page) {
    await page.locator('#PuntoDeVenta_ModalPagoDocumento_BtnCancelar').filter({ visible: true }).first().click();
    await expect(modalPago(page), 'No se cerró el modal de pago con Cancelar').toHaveCount(0, { timeout: 10000 });
    // Si el pago quedó incompleto sale "El documento no ha sido cancelado en su totalidad" (Confirmar)
    if (await existe(confirmar(page), 4000)) {
        await confirmar(page).first().click();
    }
}

/**
 * Diligencia la grid de forma de pago: Forma de pago 1 - Efectivo y Valor (+ Enter). Sin valor, paga el total.
 * Devuelve { total, recibido, cambio } después de agregar el pago.
 */
export async function registrarPagoEfectivoPV(page, valor = null) {
    await abrirPagoPV(page);
    const { total } = await leerPagoPV(page);
    expect(total, 'El total a pagar está en 0').toBeGreaterThan(0);

    const filaEfectivo = page.locator('#PuntoDeVenta_modal_F4_FormaPago tr.dx-data-row').filter({ visible: true })
        .filter({ hasText: /^\s*1\s+Efectivo\s*$/ });
    const filasAntes = await filasPago(page).count();
    await page.locator('#txtPuntoDeVentaPagoPos_Detalle_FPago_cursor_1_tarjeta').first().click();
    await expect(filaEfectivo.first(), 'No apareció la forma de pago 1 Efectivo').toBeAttached({ timeout: 10000 });
    await filaEfectivo.locator('td').nth(1).dblclick();
    await expect(page.locator('#txtPuntoDeVentaPagoPos_Detalle_FPago_cursor_1_tarjeta').filter({ hasText: 'Efectivo' }).first(),
        'No quedó seleccionada la forma de pago Efectivo').toBeAttached({ timeout: 10000 });
    await escribir(valorPagoPV(page), String(Math.round(valor === null ? total : valor)));
    await page.keyboard.press('Enter');
    await expect.poll(() => filasPago(page).count(), { message: 'No se agregó la línea de pago', timeout: 10000 })
        .toBeGreaterThan(filasAntes);
    await page.waitForTimeout(1000);
    return leerPagoPV(page);
}

/** Borra todas las líneas de pago del modal (botón Eliminar de cada fila). */
export async function eliminarPagosPV(page) {
    await abrirPagoPV(page);
    for (let intentos = 0; await filasPago(page).count() > 0 && intentos < 10; intentos++) {
        const antes = await filasPago(page).count();
        await filasPago(page).first().locator('[aria-label="Eliminar"]').first().click();
        if (await existe(confirmar(page), 2000)) {
            await confirmar(page).first().click();
        }
        await expect.poll(() => filasPago(page).count(), { message: 'No se eliminó la línea de pago', timeout: 10000 })
            .toBeLessThan(antes);
    }
    await expect(filasPago(page), 'Quedaron líneas de pago en el documento').toHaveCount(0);
}

/** Intenta eliminar el temporal con pagos y valida el aviso "No se puede eliminar el documento porque tiene pagos". */
export async function validarNoEliminaConPagosPV(page) {
    const aviso = page.locator('.swal2-popup').filter({ visible: true }).filter({ hasText: /no se puede eliminar.*tiene pagos/i });
    await page.locator('#PuntoDeVenta_BtnEliminarDocumento').filter({ visible: true }).first().click({ timeout: 10000 });
    await confirmar(page).first().click({ timeout: 10000 });
    await expect(aviso.first(), 'No apareció el aviso "No se puede eliminar el documento porque tiene pagos"')
        .toBeAttached({ timeout: 15000 });
    await confirmar(page).first().click();
    expect(await leerTotalPV(page), 'El documento se eliminó aunque tenía pagos').toBeGreaterThan(0);
}

/** Elimina el documento temporal del Punto de Venta y valida que el total quede en 0. */
export async function eliminarTemporalPV(page) {
    await page.locator('#PuntoDeVenta_BtnEliminarDocumento').filter({ visible: true }).first().click({ timeout: 10000 });
    await confirmar(page).first().click({ timeout: 10000 });
    // El aviso "Documento eliminado con éxito" no siempre se alcanza a ver (23-oct-2026): se valida que la
    // línea vuelva a quedar deshabilitada y el total en 0.
    await expect(contenedorProductoPV(page), 'El temporal no se eliminó (la línea de captura sigue habilitada)')
        .toHaveClass(CLASE_DESHABILITADO, { timeout: 15000 });
    await esperarTotalPV(page, total => total === 0, 'El total no quedó en 0 después de eliminar el temporal');
}

/** Sale del Punto de Venta (cierra su pestaña). */
export async function salirPuntoDeVenta360(page) {
    await page.locator('#PuntoDeVenta_BtnSalir').filter({ visible: true }).first().click({ timeout: 10000 });
    if (await existe(confirmar(page), 3000)) {
        await confirmar(page).first().click();
    }
    await expect(page.locator('#PuntoDeVenta_BtnSalir').filter({ visible: true }), 'No salió del Punto de Venta')
        .toHaveCount(0, { timeout: 15000 });
    await page.waitForTimeout(1500);
}

/** Abre el Punto de Venta, vende un producto, lo paga en efectivo y sale. Devuelve el valor del documento. */
export async function venderEnPuntoDeVenta360(page, { caja = CAJA_PV, filtroTx = TX_PV_FILTRO, transaccion = TX_PV, producto = PRODUCTO_PV, cantidad = '1' } = {}) {
    await abrirPuntoDeVenta360(page, caja);
    await elegirTransaccionPV(page, filtroTx, transaccion);
    // Sin limpiar, la factura saldría con las líneas y pagos que dejó otra corrida
    await limpiarTemporalPV(page);
    await agregarProductoPV(page, producto, cantidad);
    const valor = await pagarEfectivoPV(page);
    await salirPuntoDeVenta360(page);
    return valor;
}

// ---------------------------------------------------------------- Movimientos de Caja
// Revisado en el navegador el 21-oct-2026 (caja 10, AutPos):
//  - Caja #txtMovimientosCaja_StrIdCaja (lookup), fechas/usuarios de apertura y cierre
//    #txtMovimientosCaja_DatFechaA/_DatFechaC/_StrIdUsuarioA/_StrIdUsuarioC.
//  - Botones #BtnAbrirCajaMov, #BtnRetiroParcialMov, #BtnCerrarCajaMov, #BtnActualizarCajaMov
//    (Abrir habilitado solo con la caja cerrada; Retiro y Cierre solo con la caja abierta).
//  - "Detalle de caja" (.movimientos-de-caja-estado): Base Inicial (.EstadoMovimientosCaja_Base),
//    Efectivo en Caja (.EstadoMovimientosCaja_EfectivoCaja), cuadros por medio de pago
//    (button.movimientos-de-caja-medio) y pestañas Ventas / Devoluciones / Recaudos / Egresos.
//  - Grid de sesiones #gridMovimientosCaja: Caja, Fecha de apertura, Usuario de apertura, Fecha de cierre,
//    Usuario de cierre, Base, Ventas, Retiros, Saldo, Estado. Filtra por fecha (Desde/Hasta, mes actual).
//  - Abrir / Retiro parcial / Cierre abren un popup con grid de formas de pago (#gridDetalleApertura,
//    #gridDetalleRetiroParcial, #gridDetalleCierre) con una fila nueva: Forma de Pago (lista), Denominación,
//    Cantidad, Valor Unitario. Botones #BtnConfirmarAbrirCajaMov / #BtnConfirmarRetiroCajaMov /
//    #BtnConfirmarCerrarCajaMov. Avisos: "Caja abierta exitosamente", "Retiro parcial exitoso",
//    "Caja cerrada exitosamente". Al confirmar, la app abre el documento en una pestaña nueva.

const estadoCaja = page => page.locator('.movimientos-de-caja-estado');

/** Abre Movimientos > Movimientos de Caja y elige la caja. */
export async function abrirMovimientosDeCaja360(page, caja = CAJA_PV) {
    await abrirMovimientos360(page, 'Movimientos de Caja');
    const lookupCaja = page.locator('#txtMovimientosCaja_StrIdCaja .dx-lookup-field').first();
    await expect(lookupCaja, 'No abrió Movimientos de Caja').toBeVisible({ timeout: 20000 });
    await lookupCaja.click();
    await elegirCaja(page, caja);
    await expect(estadoCaja(page).first(), 'No cargó el Detalle de caja').toBeAttached({ timeout: 15000 });
    await page.waitForTimeout(2000);
}

export async function actualizarMovimientosDeCaja360(page) {
    await page.locator('#BtnActualizarCajaMov').filter({ visible: true }).first().click();
    await page.waitForTimeout(4000);
}

const leerEstadoCajaCliente = page => page.evaluate(() => {
    const est = document.querySelector('.movimientos-de-caja-estado');
    if (!est) {
        return null;
    }
    const campo = clase => {
        const e = est.querySelector(`.${clase} input`);
        return e ? e.value : '';
    };
    const medios = {};
    est.querySelectorAll('button.movimientos-de-caja-medio').forEach(b => {
        const partes = b.innerText.trim().split(/\n+/);
        medios[partes[0].trim()] = partes[partes.length - 1].trim();
    });
    return { base: campo('EstadoMovimientosCaja_Base'), efectivoCaja: campo('EstadoMovimientosCaja_EfectivoCaja'), medios };
});

const leerVentasCajaCliente = page => page.evaluate(() => {
    const grid = Array.from(document.querySelectorAll('.movimientos-de-caja-estado .dx-datagrid')).find(g => g.getClientRects().length > 0);
    if (!grid) {
        return [];
    }
    return Array.from(grid.querySelectorAll('tr.dx-data-row')).map(f => Array.from(f.cells).map(c => c.innerText.trim()));
});

/**
 * Estado de la caja abierta: { base, efectivoCaja, efectivo, ventas: [{ transaccion, documento, tercero, valor }] }.
 * Las ventas se leen de la pestaña Ventas del Detalle de caja.
 */
export async function leerEstadoCaja360(page) {
    const pestanaVentas = estadoCaja(page).locator('[role="tab"]').filter({ hasText: textoExacto('Ventas') });
    if (await existe(pestanaVentas)) {
        await pestanaVentas.first().click();
        await page.waitForTimeout(1500);
    }
    const crudo = await leerEstadoCajaCliente(page);
    expect(crudo, 'No se encontró el Detalle de caja').toBeTruthy();
    const ventas = (await leerVentasCajaCliente(page)).map(c => ({
        transaccion: c[0], documento: c[1], tercero: c[2], valor: numeroDesdeTexto(c[3])
    }));
    return {
        base: numeroDesdeTexto(crudo.base),
        efectivoCaja: numeroDesdeTexto(crudo.efectivoCaja),
        efectivo: numeroDesdeTexto(crudo.medios.Efectivo),
        ventas
    };
}

const leerSesionesCajaCliente = page => page.evaluate(() => {
    const grid = document.querySelector('#gridMovimientosCaja');
    if (!grid) {
        return [];
    }
    const encabezados = Array.from(grid.querySelectorAll('.dx-header-row td')).map(td => td.innerText.replace(/\s+/g, ' ').trim().toLowerCase());
    return Array.from(grid.querySelectorAll('tr.dx-data-row')).map(f => {
        const datos = {};
        encabezados.forEach((n, i) => { datos[n] = f.cells[i] ? f.cells[i].innerText.trim() : ''; });
        return datos;
    });
});

/** Filas del grid de sesiones de caja (claves: caja, fecha de apertura, usuario de apertura, fecha de cierre, ...). */
export async function leerSesionesCaja360(page) {
    return leerSesionesCajaCliente(page);
}

const cajaAbierta = async page => {
    const boton = page.locator('#BtnCerrarCajaMov');
    return await existe(boton) && !await estaDeshabilitado(boton);
};
export const cajaEstaAbierta360 = cajaAbierta;

/**
 * Después de abrir / retirar / cerrar la app abre el documento en otra pestaña: se vuelve a la principal.
 * En Playwright la pestaña nueva es otra Page del contexto y `page` sigue siendo la principal: basta con
 * esperar y traerla al frente.
 */
async function volverAVentanaPrincipal(page) {
    await page.waitForTimeout(3000);
    try {
        await page.bringToFront();
    } catch (e) {
        // No se pudo traer al frente: se sigue en la misma
    }
}

/** Llena la fila nueva de un grid de formas de pago (apertura, retiro o cierre). */
async function llenarFormaPagoCaja(page, gridId, { forma = 'Efectivo', cantidad = 1, valor }) {
    const fila = page.locator(`#${gridId} tr.dx-row-inserted`).filter({ visible: true });
    const celda = n => fila.locator(`td[aria-colindex="${n}"]`);
    await expect(fila.first(), `No apareció la fila de forma de pago en ${gridId}`).toBeAttached({ timeout: 15000 });
    await celda(1).locator('.dx-dropdowneditor-button').first().click();
    await page.locator('.dx-overlay-content .dx-list-item').filter({ visible: true }).filter({ hasText: textoExacto(forma) })
        .first().click();
    await celda(3).first().click();
    await escribir(celda(3).locator('input.dx-texteditor-input'), String(cantidad));
    await page.keyboard.press('Tab');
    await escribir(celda(4).locator('input.dx-texteditor-input'), String(valor));
    await page.keyboard.press('Tab');
    await page.waitForTimeout(800);
}

async function confirmarAvisoCaja(page, texto) {
    await expect(page.locator('.swal2-popup').filter({ visible: true }).filter({ hasText: texto }).first(),
        `No apareció el aviso "${texto}"`).toBeAttached({ timeout: 20000 });
    await confirmar(page).first().click();
    await volverAVentanaPrincipal(page);
}

/** Cierra la caja contando el total en caja en efectivo (1 x total). Devuelve el total contado. */
export async function cerrarCaja360(page) {
    await page.locator('#BtnCerrarCajaMov').filter({ visible: true }).first().click();
    const popup = page.locator('.dx-popup-wrapper .dx-overlay-content').filter({ visible: true }).filter({ hasText: 'Cierre de Caja' });
    await expect(popup.first(), 'No abrió el Cierre de Caja').toBeAttached({ timeout: 15000 });
    const total = numeroDesdeTexto(((await popup.first().innerText()).match(/Total en caja\s*\$?\s*([\d.,-]+)/i) || [])[1]);
    await llenarFormaPagoCaja(page, 'gridDetalleCierre', { forma: 'Efectivo', cantidad: 1, valor: Math.round(total) });
    await page.locator('#BtnConfirmarCerrarCajaMov').filter({ visible: true }).first().click();
    await confirmarAvisoCaja(page, 'Caja cerrada exitosamente');
    return total;
}

/** Abre la caja con una base en efectivo (cantidad x valor). */
export async function abrirCaja360(page, { cantidad = 1, valor = 10000 } = {}) {
    await expect(page.locator('#BtnAbrirCajaMov').first(), 'La caja ya está abierta')
        .not.toHaveClass(CLASE_DESHABILITADO, { timeout: 10000 });
    await page.locator('#BtnAbrirCajaMov').filter({ visible: true }).first().click();
    await llenarFormaPagoCaja(page, 'gridDetalleApertura', { forma: 'Efectivo', cantidad, valor });
    await page.locator('#BtnConfirmarAbrirCajaMov').filter({ visible: true }).first().click();
    await confirmarAvisoCaja(page, 'Caja abierta exitosamente');
}

/** Retiro parcial en efectivo (cantidad x valor). */
export async function retiroParcialCaja360(page, { cantidad = 1, valor }) {
    await page.locator('#BtnRetiroParcialMov').filter({ visible: true }).first().click();
    await llenarFormaPagoCaja(page, 'gridDetalleRetiroParcial', { forma: 'Efectivo', cantidad, valor });
    await page.locator('#BtnConfirmarRetiroCajaMov').filter({ visible: true }).first().click();
    await confirmarAvisoCaja(page, 'Retiro parcial exitoso');
}

/** Deja la caja abierta: si está cerrada la abre con la base indicada. */
export async function asegurarCajaAbierta360(page, base = { cantidad: 1, valor: 10000 }) {
    if (!await cajaAbierta(page)) {
        await abrirCaja360(page, base);
        await actualizarMovimientosDeCaja360(page);
    }
}

export { cerrarPestana360 };
