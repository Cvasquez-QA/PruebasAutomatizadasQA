import { expect } from '@playwright/test';
import {
    abrirMovimientos360,
    filtrarPor,
    seleccionarOpcion,
    textoExacto,
    existe,
    escribir
} from './HelpersHgi360PW.js';

/**
 * Movimientos > Documentos en test.hgi360.com (React). Versión Playwright de HelpersDocumentos360.js:
 * las funciones reciben `page` en lugar de `t`; las que leían el DOM sin `t` (leerTotalesDocumento,
 * leerDetalleDocumento) y el selector confirmarDialogo reciben `page` como primer parámetro.
 *
 * Selectores revisados en el navegador con AutPos (19-oct-2026):
 *  - Transacción  #Documento_Transaccion (lookup con buscador)   Documento  #txtDocumento
 *  - Botones      #BtnNuevoDocumento_btn  #BtnGuardarDocumento_btn  #BtnEliminarDocumento_btn  #BtnDian
 *  - Tercero      #Documento_Tercero (lookup)                    Dependencia #Documento_Dependencia
 *  - Línea de captura (siempre la 1): #txtDocumento_Detalle_<Campo>_cursor_1 y botón #txtDocumento_Detalle_Boton_1
 *    Al confirmar el producto con Enter la app lo carga (~1 s) y mueve el foco (Remesa, Descripción o
 *    Cantidad según la transacción): se espera a que el foco salga del producto.
 *  - Líneas grabadas: grid [data-testid="gridDocumentosConsulta"]; columnas por nombre
 *    (Producto, Cantidad, Valor unitario, Valor total, IVA, Total...). Acciones de fila .erp-grid-action-glyph
 *    (por fila: editar, eliminar).
 *  - Totales  #txtDocumento_SubTotal  _Iva  _ImpCon  _Total  _Valor  _Neto (.dx-texteditor-input)
 *  - Descargar pedido: #Documento_Descargar_Pedido > "Cargar un solo Pedido" > grid
 *    [data-testid="gridPedidos_documentos"] (checkbox por fila) > #btnCargarPedidos_documentos_btn
 *  - Confirmaciones: button.swal2-confirm   Aviso de guardado: .erp-toast "Documento guardado con éxito"
 */

export const confirmarDialogo = page => page.locator('button.swal2-confirm').filter({ visible: true });
const avisoError = page => page.locator('.erp-toast[data-type="error"], .erp-toast[data-type="warning"]').filter({ visible: true });
const numeroDocumento = page => page.locator('#txtDocumento .dx-texteditor-input').first();
const productoCaptura = page => page.locator('#txtDocumento_Detalle_Producto_cursor_1').first();
// Revisado el 23-oct-2026: cada línea tiene además el ícono "Ver Existencias del Producto" con la misma clase
// .erp-grid-action-glyph, así que ya no sirve contar íconos (nth(indice * 2)). Se usa la fila y el aria-label.
const filasDetalle = page => page.locator('[data-testid="gridDocumentosConsulta"] tr.dx-data-row');
const accionLinea = (page, indice, accion) => filasDetalle(page).nth(indice).locator(`[aria-label="${accion}"]`).first();

// El total se recalcula entre 2 y 5 s después de grabar o eliminar una línea.
const ESPERA_TOTAL = 15000;

/** '5.000,000' -> 5000 ; '-1.234,50' -> -1234.5 */
export const numeroDesdeTexto = texto => {
    const coincidencias = String(texto ?? '').match(/-?[\d.]+(,\d+)?/g);
    if (!coincidencias) {
        return 0;
    }
    const limpio = coincidencias[coincidencias.length - 1].replace(/\./g, '').replace(',', '.');
    return Number(limpio) || 0;
};

const leerTotalesCliente = page => page.evaluate(() => {
    const valor = id => {
        const input = document.querySelector(`#txtDocumento_${id} .dx-texteditor-input`);
        return input ? input.value : '';
    };
    return {
        subtotal: valor('SubTotal'),
        iva: valor('Iva'),
        impcon: valor('ImpCon'),
        total: valor('Total'),
        valor: valor('Valor'),
        neto: valor('Neto'),
        rtefte: valor('RteFte'),
        retiva: valor('RetIva'),
        retica: valor('RetIca')
    };
});

/** Totales del documento como números. */
export async function leerTotalesDocumento(page) {
    const crudos = await leerTotalesCliente(page);
    const totales = {};
    for (const clave of Object.keys(crudos)) {
        totales[clave] = numeroDesdeTexto(crudos[clave]);
    }
    return totales;
}

const leerDetalleCliente = page => page.evaluate(() => {
    const grid = document.querySelector('[data-testid="gridDocumentosConsulta"]');
    if (!grid) {
        return [];
    }
    // Revisado el 23-oct-2026: la grid de líneas grabadas NO tiene encabezado propio; los títulos están en la
    // grid de captura (#gridDocumentosContainer). Se busca el encabezado en el ancestro más cercano y se
    // empareja por aria-colindex.
    let contenedor = grid;
    while (contenedor && !contenedor.querySelector('.dx-header-row')) {
        contenedor = contenedor.parentElement;
    }
    const encabezados = {};
    if (contenedor) {
        Array.from(contenedor.querySelector('.dx-header-row').cells).forEach((td, i) => {
            encabezados[td.getAttribute('aria-colindex') || String(i + 1)] = td.innerText.replace(/\s+/g, ' ').trim().toLowerCase();
        });
    }
    return Array.from(grid.querySelectorAll('tr.dx-data-row')).map(fila => {
        const datos = {};
        Array.from(fila.cells).forEach((td, i) => {
            const nombre = encabezados[td.getAttribute('aria-colindex') || String(i + 1)];
            if (nombre) {
                datos[nombre] = td.innerText.trim();
            }
        });
        return datos;
    });
});

/**
 * Líneas grabadas del documento. Cada línea trae el texto de cada columna (claves en minúscula,
 * p. ej. 'producto', 'cantidad', 'valor total', 'iva', 'total') y los valores numéricos en `num`.
 */
export async function leerDetalleDocumento(page) {
    const filas = await leerDetalleCliente(page);
    return filas.map(fila => {
        const num = {};
        for (const clave of Object.keys(fila)) {
            num[clave] = numeroDesdeTexto(fila[clave]);
        }
        return { ...fila, num };
    });
}

/** Espera hasta que el total del documento cumpla la condición (o falla con el mensaje). */
export async function esperarTotalDocumento(page, cumple, mensaje) {
    const inicio = Date.now();
    let { total } = await leerTotalesDocumento(page);
    while (!cumple(total) && Date.now() - inicio < ESPERA_TOTAL) {
        await page.waitForTimeout(500);
        ({ total } = await leerTotalesDocumento(page));
    }
    expect(cumple(total), `${mensaje} (total actual: ${total})`).toBeTruthy();
    return total;
}

/** Espera hasta que el grid de detalle tenga `cantidad` líneas. */
export async function esperarLineasDocumento(page, cantidad, mensaje) {
    const inicio = Date.now();
    let lineas = await leerDetalleDocumento(page);
    while (lineas.length !== cantidad && Date.now() - inicio < ESPERA_TOTAL) {
        await page.waitForTimeout(500);
        lineas = await leerDetalleDocumento(page);
    }
    expect(lineas.length, mensaje || `El documento debería tener ${cantidad} líneas`).toEqual(cantidad);
    return lineas;
}

/** Elige la transacción en el lookup del encabezado. */
export async function elegirTransaccionDocumento(page, filtro, texto) {
    const campo = page.locator('#Documento_Transaccion .dx-lookup-field').first();
    await expect(campo, 'No se ve el campo Transacción').toBeVisible({ timeout: 15000 });
    await campo.click();
    await filtrarPor(page, filtro);
    await seleccionarOpcion(page, texto);
    await page.waitForTimeout(1500);
}

/** Abre Movimientos > Documentos (si no está abierto), pulsa Nuevo y elige la transacción. */
export async function nuevoDocumento360(page, filtro, texto, { abrir = true } = {}) {
    if (abrir) {
        await abrirMovimientos360(page, 'Documentos');
        await expect(page.locator('.erp-page-skeleton-toolbar').filter({ visible: true })).toHaveCount(0, { timeout: 20000 });
    }
    // En la lista de documentos (POS) el botón Nuevo es el "+" #BtnNuevoDocumento; dentro del documento es #BtnNuevoDocumento_btn
    await page.locator('#BtnNuevoDocumento_btn, #BtnNuevoDocumento').filter({ visible: true }).first().click({ timeout: 15000 });
    await page.waitForTimeout(1500);
    await elegirTransaccionDocumento(page, filtro, texto);
}

/** Elige el tercero del encabezado por su código (el nombre puede traer espacios dobles). */
export async function elegirTerceroDocumento(page, codigo) {
    await page.locator('#Documento_Tercero .dx-lookup-field').first().click();
    await filtrarPor(page, codigo);
    await seleccionarOpcion(page, new RegExp(`^\\s*${codigo} -`));
    await expect(page.locator('#Documento_Tercero').filter({ hasText: String(codigo) }).first(),
        `No quedó seleccionado el tercero ${codigo}`).toBeAttached({ timeout: 5000 });
}

/** Escribe la dependencia del encabezado (campo numérico con lupa). */
export async function escribirDependenciaDocumento(page, dependencia) {
    await escribir(page.locator('#Documento_Dependencia .dx-texteditor-input'), String(dependencia));
    await page.keyboard.press('Tab');
}

/**
 * Deja una dependencia en el encabezado. Si es una lista elige la primera opción; si es el campo con lupa,
 * la dependencia la trae el tercero elegido (la lupa no abre buscador y digitar el código no la valida).
 */
export async function asegurarDependenciaDocumento360(page) {
    const lista = page.locator('#Documento_Dependencia .dx-lookup-field');
    if (await existe(lista)) {
        await lista.first().click();
        await page.locator('.dx-overlay-content').filter({ visible: true }).locator('.dx-list-item').first()
            .click({ timeout: 10000 });
        return;
    }
    await expect(page.locator('#Documento_Dependencia .dx-texteditor-input').first(), 'El documento quedó sin dependencia')
        .not.toHaveValue('', { timeout: 10000 });
}

/** Guarda el encabezado; si el primer clic no guarda, reintenta una vez. Devuelve el número del documento. */
export async function guardarDocumento360(page) {
    await page.locator('#BtnGuardarDocumento_btn').filter({ visible: true }).first().click();
    await page.waitForTimeout(3000);
    // Con el tercero por defecto (0 - GENERAL) las transacciones electrónicas abren "Validación tercero"
    // (NIT incorrecto) y proponen el Consumidor Final: se acepta la propuesta.
    const validacionTercero = page.locator('.dx-overlay-content').filter({ visible: true }).filter({ hasText: /Validaci[oó]n tercero/i });
    if (await existe(validacionTercero)) {
        await validacionTercero.locator('.dx-button, button').filter({ hasText: 'Aceptar' }).first().click();
        await page.waitForTimeout(3000);
    }
    if (!await numeroDocumento(page).inputValue()) {
        await page.locator('#BtnGuardarDocumento_btn').filter({ visible: true }).first().click();
        await page.waitForTimeout(3000);
    }
    const numero = await numeroDocumento(page).inputValue();
    expect(numero, 'El documento no quedó guardado (sin número)').toBeTruthy();
    return numero;
}

async function escribirCampoCaptura(page, campo, valor) {
    // Clic, Ctrl+A, Retroceso y escribir (escribir() hace exactamente esa secuencia)
    await escribir(page.locator(`#txtDocumento_Detalle_${campo}_cursor_1`), String(valor));
}

/** Escribe el producto en la línea de captura y espera a que la app lo cargue. */
export async function escribirProductoDocumento(page, producto) {
    await escribir(productoCaptura(page), String(producto));
    await page.keyboard.press('Enter');
    await expect(productoCaptura(page), `No terminó de cargar el producto ${producto}`).not.toBeFocused({ timeout: 10000 });
    await page.waitForTimeout(800);
}

/**
 * Agrega una línea: producto y, si se indican, cantidad y valor unitario; luego la graba.
 * Devuelve la cantidad de líneas que quedaron en el documento.
 */
export async function agregarLineaDocumento(page, producto, { cantidad = null, valor = null } = {}) {
    const antes = (await leerDetalleDocumento(page)).length;
    await escribirProductoDocumento(page, producto);
    if (cantidad !== null) {
        await escribirCampoCaptura(page, 'Cantidad', cantidad);
    }
    if (valor !== null) {
        await escribirCampoCaptura(page, 'ValorUnitario', valor);
    }
    await page.locator('#txtDocumento_Detalle_Boton_1 .dx-icon-save').first().click();
    await page.waitForTimeout(1000);
    await expect(avisoError(page), `La línea del producto ${producto} no se grabó`).toHaveCount(0, { timeout: 1500 });
    const lineas = await esperarLineasDocumento(page, antes + 1, `No se grabó la línea del producto ${producto}`);
    return lineas.length;
}

/** Sube la línea `indice` (0 = primera) a la captura, cambia la cantidad y la graba. */
export async function editarCantidadLineaDocumento(page, indice, cantidad) {
    const lineas = await leerDetalleDocumento(page);
    expect(lineas.length, `No existe la línea ${indice + 1} para editarla`).toBeGreaterThan(indice);
    const producto = lineas[indice].producto;
    await accionLinea(page, indice, 'Editar').click();
    await expect(productoCaptura(page), 'La línea no cargó para editarla').toHaveValue(String(producto), { timeout: 10000 });
    await page.waitForTimeout(500);
    await escribirCampoCaptura(page, 'Cantidad', cantidad);
    await page.locator('#txtDocumento_Detalle_Boton_1 .dx-icon-save').first().click();
    await page.waitForTimeout(1500);
}

/** Sube la línea `indice` (0 = primera) a la captura sin grabarla. */
export async function subirLineaDocumento(page, indice) {
    const lineas = await leerDetalleDocumento(page);
    expect(lineas.length, `No existe la línea ${indice + 1} para editarla`).toBeGreaterThan(indice);
    await accionLinea(page, indice, 'Editar').click();
    await expect(productoCaptura(page), 'La línea no cargó para editarla')
        .toHaveValue(String(lineas[indice].producto), { timeout: 10000 });
    await page.waitForTimeout(500);
}

/** Elimina la línea `indice` (0 = primera). */
export async function eliminarLineaDocumento(page, indice) {
    const antes = (await leerDetalleDocumento(page)).length;
    await accionLinea(page, indice, 'Eliminar').click();
    await confirmarDialogo(page).first().click({ timeout: 10000 });
    await esperarLineasDocumento(page, antes - 1, 'No se eliminó la línea');
}

/** Escribe el número en el campo Documento (Ctrl+A, Retroceso, número) y lo confirma con Enter. */
async function escribirNumeroDocumento(page, numero) {
    await escribir(numeroDocumento(page), String(numero));
    await page.keyboard.press('Enter');
    await page.waitForTimeout(3000);
}

/** Carga un documento existente de la transacción elegida escribiendo su número. */
export async function cargarDocumento360(page, numero) {
    await escribirNumeroDocumento(page, numero);
    await expect(numeroDocumento(page), `No cargó el documento ${numero}`).toHaveValue(String(numero), { timeout: 10000 });
}

/** Elimina el documento que está abierto. */
export async function eliminarDocumentoActual360(page) {
    await page.locator('#BtnEliminarDocumento_btn').filter({ visible: true }).first().click();
    await confirmarDialogo(page).first().click({ timeout: 10000 });
    await page.waitForTimeout(3000);
    await expect(numeroDocumento(page), 'El documento no se eliminó').toHaveValue('', { timeout: 10000 });
}

/** Elimina un documento por transacción y número, si existe (para limpiar datos de prueba). */
export async function eliminarDocumentoSiExiste360(page, filtro, texto, numero) {
    if (!numero) {
        return;
    }
    await elegirTransaccionDocumento(page, filtro, texto);
    await escribirNumeroDocumento(page, numero);
    if (await numeroDocumento(page).inputValue() === String(numero)) {
        // [03-nov-2026] Un documento ya validado por la DIAN no se puede eliminar (Eliminar queda deshabilitado):
        // se avisa en consola en vez de fallar la limpieza.
        const btnEliminar = page.locator('#BtnEliminarDocumento_btn').filter({ visible: true });
        const deshabilitado = !await existe(btnEliminar)
            || await btnEliminar.first().evaluate(el => el.classList.contains('dx-state-disabled')
                || el.hasAttribute('disabled')
                || el.getAttribute('aria-disabled') === 'true');
        if (deshabilitado) {
            console.log(`[AVISO] No se pudo eliminar el documento ${filtro} ${numero}: el botón Eliminar está deshabilitado (p. ej. ya validado por la DIAN).`);
            return;
        }
        await eliminarDocumentoActual360(page);
    }
}

/** Descarga un pedido en el documento abierto (Descargar pedido > Cargar un solo Pedido). */
export async function cargarPedidoEnDocumento360(page, numeroPedido) {
    const campoPedido = page.locator('#Documento_Pedido .dx-texteditor-input').first();
    if (await campoPedido.getAttribute('disabled') === null) {
        await escribir(campoPedido, String(numeroPedido));
        await page.keyboard.press('Enter');
    }
    const filaPedido = page.locator('[data-testid="gridPedidos_documentos"] tr.dx-data-row')
        .filter({ has: page.locator('td').filter({ visible: true, hasText: textoExacto(String(numeroPedido)) }) });
    // La lista de pedidos se pagina (revisado el 26-oct-2026): se busca el número en "Buscar..."
    const buscar = page.locator('.dx-overlay-content').filter({ visible: true })
        .locator('input[placeholder="Buscar..."], .dx-datagrid-search-panel input.dx-texteditor-input');
    await page.locator('#Documento_Descargar_Pedido').first().click();
    await page.locator('.dx-overlay-content .dx-list-item').filter({ visible: true }).filter({ hasText: 'Cargar un solo Pedido' })
        .first().click();
    if (await existe(buscar, 10000)) {
        await escribir(buscar.first(), String(numeroPedido));
        await page.waitForTimeout(2000);
    }
    await expect(filaPedido.first(), `No aparece el pedido ${numeroPedido} para descargar`).toBeAttached({ timeout: 15000 });
    await filaPedido.locator('.dx-checkbox, .dx-select-checkbox').first().click();
    await page.locator('#btnCargarPedidos_documentos_btn').first().click();
    await page.waitForTimeout(2000);
    if (await existe(confirmarDialogo(page), 3000)) {
        await confirmarDialogo(page).first().click();
    }
}

/** Envía el documento abierto a la DIAN (botón DIAN > Enviar). Devuelve el mensaje de error, si hubo. */
export async function enviarDocumentoDian360(page) {
    await page.locator('#BtnDian').first().click();
    await page.locator('.dx-overlay-content .dx-list-item').filter({ visible: true }).filter({ hasText: 'Enviar' }).first().click();
    await page.waitForTimeout(6000);
    const aviso = page.locator('.swal2-popup').filter({ visible: true });
    let mensaje = '';
    if (await existe(aviso)) {
        mensaje = await aviso.first().innerText();
        if (await existe(confirmarDialogo(page))) {
            await confirmarDialogo(page).first().click();
        }
    }
    if (await existe(avisoError(page))) {
        mensaje = `${mensaje} ${await avisoError(page).first().innerText()}`.trim();
    }
    return mensaje;
}
