import { expect } from '@playwright/test';
import {
    filtrarPorInput,
    popupEdicion360,
    abrirMovimientos360,
    elegirEnLookup360,
    buscarEnGrid360,
    filaGrid360,
    accionFilaGrid360,
    eliminarFilaGrid360,
    eliminarFilaSiExiste360,
    guardarPopup360,
    escaparRegex,
    existe,
    escribir
} from './HelpersHgi360PW.js';

/* ----------------------------------------------------------------------------
 * Helpers de las pruebas de Nómina en Hgi360 Web (React, sin iframes).
 * Versión Playwright de HelpersNomina360.js: reciben `page` en lugar de `t`; los que devolvían un
 * Selector (aviso360, filaNovedad360) reciben `page` primero y devuelven un Locator.
 * --------------------------------------------------------------------------*/

const listaVisible = page => page.locator('.dx-overlay-content').filter({ visible: true }).locator('.dx-list-item');
// Dentro de un formulario modal el primer input visible del overlay es del formulario, no el buscador de la lista
const buscadorLista = page => page.locator('.dx-overlay-content input.dx-texteditor-input[placeholder="Buscar"]')
    .filter({ visible: true });

/** Abre la lista (lookup) del contenedor, filtra con el buscador visible si se indica y elige la opción que contiene el texto. */
export async function elegirEnLista360(page, contenedor, opcion, filtro = null) {
    await page.locator(`${contenedor} .dx-lookup-field`).filter({ visible: true }).first().click();
    if (filtro !== null) {
        await expect(buscadorLista(page).first(), `No se abrió el buscador de ${contenedor}`).toBeAttached({ timeout: 10000 });
        await escribir(buscadorLista(page).last(), String(filtro));
        await page.waitForTimeout(2000);
    }
    const patron = opcion instanceof RegExp ? opcion : new RegExp(escaparRegex(opcion));
    const candidata = listaVisible(page).filter({ hasText: patron });
    await expect(candidata.first(), `No apareció la opción "${opcion}" en ${contenedor}`).toBeAttached({ timeout: 10000 });
    await candidata.first().click();
    await expect(page.locator(`${contenedor} .dx-lookup-field`).filter({ hasText: patron }).first(),
        `No quedó "${opcion}" en ${contenedor}`).toBeAttached({ timeout: 10000 });
}

/**
 * Escribe en un campo (input o textarea) del popup de edición y valida que el valor quedó.
 * Se pega el valor: escrito carácter por carácter, un NumberBox con formato corta los valores grandes.
 */
export async function escribirEnPopup360(page, campo, valor) {
    const input = popupEdicion360(page).locator(`input.dx-texteditor-input[id$="_${campo}"], textarea[id$="_${campo}"]`);
    await expect(input.first(), `No apareció el campo ${campo} en el popup de edición`).toBeAttached({ timeout: 10000 });
    await input.first().fill(String(valor));
    await page.keyboard.press('Tab');
    if (/^\d+$/.test(String(valor))) {
        const mostrado = String(await input.first().inputValue() || '');
        const escrito = mostrado.replace(/,\d*$/, '').replace(/\D/g, '');
        expect(escrito, `El campo ${campo} quedó con "${mostrado}"`).toEqual(String(valor));
    }
}

/** Toast del ERP o swal visible con el texto indicado (string o RegExp). */
export const aviso360 = (page, texto) => page.locator('.erp-toast, .swal2-popup').filter({ visible: true }).filter({ hasText: texto });

/** Espera el aviso (hasta espera ms); luego espera a que se cierre para que el siguiente no se confunda con este. */
export async function validarAviso360(page, texto, mensaje, espera = 30000) {
    await expect(aviso360(page, texto).first(), mensaje).toBeAttached({ timeout: espera });
    const confirmar = page.locator('.swal2-popup').filter({ visible: true }).locator('button.swal2-confirm');
    if (await existe(confirmar)) {
        await confirmar.first().click();
    }
    await expect(aviso360(page, texto), `El aviso "${texto}" no se cerró`).toHaveCount(0, { timeout: 20000 });
}

/** Espera hasta ms a que el selector (Locator) exista (consultando en ciclo) y devuelve si existe. */
export async function existeConEspera360(page, selector, ms) {
    const inicio = Date.now();
    while (!await existe(selector) && Date.now() - inicio < ms) {
        await page.waitForTimeout(500);
    }
    return existe(selector);
}

/**
 * Busca el registro en el grid y lo elimina si aparece (espera a que el grid filtre).
 * No usa buscarEnGrid360: algunos grids filtrados sin filas no muestran el aviso "sin datos" y esa espera falla.
 */
export async function eliminarSiExiste360(page, grid, texto) {
    const contenedor = page.locator(`[data-testid="${grid}"], #${grid}`).filter({ visible: true });
    const buscador = contenedor.locator('.dx-datagrid-search-panel .dx-texteditor-input');
    await expect(buscador.first(), `No apareció el buscador del grid ${grid}`).toBeAttached({ timeout: 15000 });
    await existeConEspera360(page, contenedor.locator('tr.dx-data-row, .dx-datagrid-nodata').filter({ visible: true }), 10000);
    await escribir(buscador, String(texto));
    await page.waitForTimeout(1500);
    if (await existeConEspera360(page, filaGrid360(page, grid, texto), 8000)) {
        await eliminarFilaGrid360(page, grid, texto);
    }
}

/** Cierra los toasts visibles (tapan los botones de la parte inferior derecha) o espera a que se oculten. */
export async function cerrarToasts360(page) {
    const toast = page.locator('.erp-toast').filter({ visible: true });
    const inicio = Date.now();
    while (await existe(toast) && Date.now() - inicio < 20000) {
        const cerrar = toast.locator('button, [role="button"], [class*="close"]').filter({ visible: true });
        if (await existe(cerrar)) {
            // El toast puede ocultarse entre la consulta y el clic: no se falla por eso
            await cerrar.first().click({ timeout: 2000 }).catch(() => {});
        }
        await page.waitForTimeout(500);
    }
}

/** Abre la lista del campo y la cierra sin elegir (equivale al "Cancelar" de las pruebas legacy). */
export async function abrirYCerrarLista360(page, contenedor) {
    await page.locator(`${contenedor} .dx-lookup-field, ${contenedor} .dx-texteditor-input`).first().click();
    await expect(page.locator('.dx-overlay-content').filter({ visible: true }).first(),
        `No se abrió la lista ${contenedor}`).toBeAttached({ timeout: 10000 });
    await page.keyboard.press('Escape');
    await page.waitForTimeout(500);
}

/** Elige una opción de un SelectBox (lista desplegable sin popup de búsqueda); texto: inicio de la opción o RegExp. */
export async function elegirEnSelectBox360(page, contenedor, texto) {
    const opcion = listaVisible(page).filter({
        hasText: texto instanceof RegExp ? texto : new RegExp(`^\\s*${escaparRegex(texto)}`)
    });
    await page.locator(`${contenedor} .dx-dropdowneditor-icon, ${contenedor} .dx-texteditor-input`).first().click();
    await expect(opcion.first(), `No aparece "${texto}" en ${contenedor}`).toBeAttached({ timeout: 10000 });
    await opcion.first().click();
    await page.waitForTimeout(800);
}

/**
 * Elige un empleado (o cualquier registro) en un campo de selección que puede ser lookup simple o
 * selección múltiple con botón Aceptar. Filtra por el texto y elige la opción que lo contiene.
 */
export async function elegirRegistro360(page, contenedor, texto) {
    await page.locator(`${contenedor} .dx-lookup-field, ${contenedor} .dx-texteditor-input, ${contenedor} .dx-tag-container`)
        .first().click();
    if (await existe(buscadorLista(page), 5000)) {
        await escribir(buscadorLista(page).last(), String(texto));
        await page.waitForTimeout(2000);
    } else if (await existe(filtrarPorInput(page), 1000)) {
        await escribir(filtrarPorInput(page), String(texto));
        await page.waitForTimeout(2000);
    }
    const opcion = listaVisible(page).filter({ hasText: String(texto) });
    await expect(opcion.first(), `No aparece "${texto}" en ${contenedor}`).toBeAttached({ timeout: 10000 });
    // En las listas de selección múltiple el clic en el texto no marca el ítem: hay que marcar la casilla
    const casilla = opcion.first().locator('.dx-list-select-checkbox');
    await (await existe(casilla) ? casilla.first() : opcion.first()).click();
    await page.waitForTimeout(800);
    const aceptar = page.locator('.dx-overlay-content').filter({ visible: true }).locator('.dx-button')
        .filter({ hasText: /^\s*(Aceptar|OK|Listo)\s*$/ });
    if (await existe(aceptar)) {
        await aceptar.first().click();
        await page.waitForTimeout(800);
    }
    const multiple = page.locator(contenedor).and(page.locator('.erp-multi-select-list-dropdown'));
    if (await existe(multiple)) {
        await expect(multiple.locator('input[type="hidden"]').first(), `No quedó "${texto}" en ${contenedor}`)
            .toHaveValue(new RegExp(escaparRegex(String(texto))));
    }
}

/** Elige una opción de una lista dentro del popup de edición de un grid (campo: sufijo del id, p. ej. IntTipoContrato). */
export async function elegirEnPopup360(page, campo, texto) {
    // Equivale a .parent('.dx-lookup, .dx-selectbox, .dx-dropdowneditor').nth(0): el editor más cercano que
    // contiene el campo (el más interno, último en orden del documento)
    const editor = popupEdicion360(page).locator('.dx-lookup, .dx-selectbox, .dx-dropdowneditor')
        .filter({ has: page.locator(`[id$="_${campo}"]`) })
        .last();
    await expect(editor, `No apareció la lista ${campo} en el popup de edición`).toBeAttached({ timeout: 10000 });
    await editor.locator('.dx-lookup-field, .dx-texteditor-input').first().click();
    if (await existe(buscadorLista(page), 3000)) {
        await escribir(buscadorLista(page).last(), String(texto));
        await page.waitForTimeout(1500);
    }
    const opcion = listaVisible(page).filter({ hasText: String(texto) });
    await expect(opcion.first(), `No aparece "${texto}" en ${campo}`).toBeAttached({ timeout: 10000 });
    await opcion.first().click();
    await page.waitForTimeout(800);
}

/** Escribe una fecha yyyy-MM-dd en un DateBox y la confirma con Enter. */
export async function escribirFechaNomina360(page, contenedor, fecha) {
    await escribir(page.locator(`${contenedor} .dx-texteditor-input`), fecha);
    await page.keyboard.press('Enter');
    await page.waitForTimeout(500);
}

/** Lee la fecha del DateBox como yyyy-MM-dd (acepta dd/MM/yyyy). */
export async function leerFechaNomina360(page, contenedor) {
    const valor = String(await page.locator(`${contenedor} .dx-texteditor-input`).first().inputValue() || '').trim();
    const dmy = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(valor);
    return dmy ? `${dmy[3]}-${dmy[2]}-${dmy[1]}` : valor;
}

/** Valor numérico de un NumberBox ("1.000.000", "10,00 %", "$ 5.000"). */
export async function leerNumeroNomina360(page, contenedor) {
    const texto = String(await page.locator(`${contenedor} .dx-texteditor-input`).first().inputValue() || '');
    return parseFloat(texto.replace(/[^\d,.-]/g, '').replace(/\./g, '').replace(',', '.'));
}

/* ----------------------------------------------------------------------------
 * Movimientos > Prestamos
 * --------------------------------------------------------------------------*/

const GRID_PRESTAMOS = 'gridNomMPrestamos';

/** Abre Prestamos con el empleado y concepto, y borra el préstamo de una ejecución anterior (por observación). */
export async function abrirPrestamos360(page, empleado, concepto, observaciones) {
    await abrirMovimientos360(page, 'Prestamos');
    await expect(page.locator('#lkpEmpleadoNomMPrestamos').filter({ visible: true }).first(),
        'No se abrió Movimientos > Prestamos').toBeAttached({ timeout: 20000 });
    await elegirEnLookup360(page, '#lkpEmpleadoNomMPrestamos', empleado, empleado);
    await elegirEnLookup360(page, '#lkpConceptoNomMPrestamos', concepto, concepto);
    for (const observacion of observaciones) {
        await eliminarFilaSiExiste360(page, GRID_PRESTAMOS, observacion);
    }
}

/** Valida el préstamo creado, lo edita (valor, cuota, tasa y observación), valida el cambio y lo borra. */
export async function editarYEliminarPrestamo360(page, observacion, editado) {
    await buscarEnGrid360(page, GRID_PRESTAMOS, observacion);
    await expect(filaGrid360(page, GRID_PRESTAMOS, observacion).first(),
        `No se creó el préstamo "${observacion}"`).toBeAttached({ timeout: 15000 });

    await accionFilaGrid360(page, GRID_PRESTAMOS, observacion, 'Editar');
    await escribirEnPopup360(page, 'IntValor', editado.valor);
    await escribirEnPopup360(page, 'IntCuota', editado.cuota);
    await escribirEnPopup360(page, 'IntTasa', editado.tasa);
    await escribirEnPopup360(page, 'StrObservaciones', editado.observacion);
    await guardarPopup360(page);

    await buscarEnGrid360(page, GRID_PRESTAMOS, editado.observacion);
    await expect(filaGrid360(page, GRID_PRESTAMOS, editado.observacion).first(),
        `No se ve el préstamo editado "${editado.observacion}"`).toBeAttached({ timeout: 15000 });
    await eliminarFilaGrid360(page, GRID_PRESTAMOS, editado.observacion);
}

/* ----------------------------------------------------------------------------
 * Movimientos > Novedades por Empleado / por Concepto
 * --------------------------------------------------------------------------*/

/** Fila del grid que contiene el texto (en cualquier columna). */
export const filaNovedad360 = (page, grid, texto) => page.locator(`#${grid} tr.dx-data-row`)
    .filter({ visible: true })
    .filter({ hasText: String(texto) });

/** Pulsa Guardar del formulario de novedad; falla con el mensaje del ERP si responde con error. */
export async function guardarNovedad360(page, idGuardar) {
    await page.locator(`#${idGuardar}`).filter({ visible: true }).first().click();
    const aviso = page.locator('.erp-toast, .swal2-popup').filter({ visible: true });
    await expect(aviso.first(), 'No apareció respuesta al guardar la novedad').toBeAttached({ timeout: 30000 });
    const texto = await aviso.first().innerText();
    const error = await existe(page.locator('.erp-toast[data-type="error"], .swal2-icon-error').filter({ visible: true }));
    expect(error, `El ERP rechazó la novedad: ${texto}`).toBeFalsy();
    const confirmar = page.locator('.swal2-popup').filter({ visible: true }).locator('button.swal2-confirm');
    if (await existe(confirmar)) {
        await confirmar.first().click();
    }
    await page.waitForTimeout(1500);
}

/** Selecciona la fila que contiene el texto, pulsa "Eliminar seleccionados" y confirma. */
export async function eliminarNovedadSeleccionada360(page, grid, texto) {
    const fila = filaNovedad360(page, grid, texto);
    await expect(fila.first(), `No se encontró la novedad "${texto}" en ${grid}`).toBeAttached({ timeout: 15000 });
    await fila.first().locator('.dx-select-checkbox, .dx-checkbox').first().click();
    await page.waitForTimeout(800);
    const eliminarSeleccionados = page.locator(`[id^="btnEliminarSeleccionados"], #${grid} .dx-datagrid-header-panel [aria-label*="liminar"]`)
        .filter({ visible: true });
    await expect(eliminarSeleccionados.first(), `No apareció "Eliminar seleccionados" en ${grid}`).toBeAttached({ timeout: 10000 });
    await eliminarSeleccionados.first().click();
    const confirmar = page.locator('.swal2-popup button.swal2-confirm, .dx-dialog .dx-button, .dx-overlay-content .dx-button')
        .filter({ visible: true })
        .filter({ hasText: /^\s*(S[ií]|Aceptar|Eliminar)\b/i });
    await expect(confirmar.first(), 'No apareció la confirmación de eliminar').toBeAttached({ timeout: 10000 });
    await confirmar.first().click();
    await expect(fila, `La novedad "${texto}" sigue en ${grid} después de eliminarla`).toHaveCount(0, { timeout: 20000 });
}

/** Borra la novedad de una ejecución anterior si quedó en el grid. */
export async function eliminarNovedadSiExiste360(page, grid, texto) {
    await expect(page.locator(`#${grid} tr.dx-data-row, #${grid} .dx-datagrid-nodata`).filter({ visible: true }).first(),
        `El grid ${grid} no terminó de cargar`).toBeAttached({ timeout: 20000 });
    while (await existe(filaNovedad360(page, grid, texto), 3000)) {
        await eliminarNovedadSeleccionada360(page, grid, texto);
    }
}

/**
 * Llena el formulario de novedad (prefijo de los ids, p. ej. 'txtNovedades_' o 'txtNovedades_Conceptos_')
 * con los mismos datos de las pruebas legacy.
 */
export async function llenarNovedad360(page, prefijo, datos) {
    const texto = async (campo, valor) => {
        await escribir(page.locator(`#${prefijo}${campo} .dx-texteditor-input`), String(valor));
        await page.keyboard.press('Tab');
    };
    await escribirFechaNomina360(page, `#${prefijo}FechaInicial`, datos.fechaInicial);
    await texto('Contrato', datos.contrato);
    await texto('Documento', datos.documento);
    await texto('Cantidad', datos.cantidad);
    await texto('Valor', datos.valor);
    await texto('Sistema', datos.sistema);
    // Sucursal, CCosto y SubCCosto quedan con los del empleado: al elegir "0 - GENERAL" el campo queda vacío
    for (const lista of ['Sucursal', 'CCosto', 'SubCCosto']) {
        await expect(page.locator(`#${prefijo}${lista} .dx-lookup-field`).first(), `${lista} quedó vacío en la novedad`)
            .toHaveText(/\S/);
    }
    await texto('HorasW', datos.horasW);
    await texto('Acu', datos.acu);
    await texto('Observaciones', datos.observacion);
}

/** Suma días a una fecha yyyy-MM-dd. */
export function sumarDiasNomina360(fecha, dias) {
    const [anio, mes, dia] = fecha.split('-').map(Number);
    const d = new Date(anio, mes - 1, dia + Number(dias));
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
