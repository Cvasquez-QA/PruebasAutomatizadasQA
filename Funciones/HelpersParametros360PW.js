import { expect } from '@playwright/test';
import { abrirHerramientas360, existe, esVisible, escribir, textoExacto, escaparRegex } from './HelpersHgi360PW.js';
import { PESTANAS_PARAMETROS, camposDe } from './InventarioParametros360PW.js';

/**
 * Versión Playwright de HelpersParametros360.js (TestCafe). Mismos nombres; reciben `page` en lugar de `t`.
 * Los selectores que en TestCafe no recibían `t` (control360, filaGridParametros, popupEdicionParametros...)
 * reciben `page` como primer parámetro y devuelven un Locator.
 *
 * Herramientas > Parámetros en test.hgi360.com (React). Revisado en el navegador el 29-oct-2026 (AutAdmin, 8902).
 *
 *  - Pestañas: #tabs_parametros_<Clave> (Admin = "General", Params, Administrativo, Contable, Nomina, Pos, CRM,
 *    Movil, PH, Defecto, Mensajes, Plantilla); contenido #tabs_parametros_content_<Clave>.
 *    Subpestañas: #tabs_parametrosAdmin_<X> (Inventarios, Cartera, Documentos) y #tabs_parametrosNom_<X>
 *    (General, Conceptos, Dispositivos); contenido #tabs_parametrosAdmin_content_<X> / #tabs_parametrosNom_content_<X>.
 *  - Sin editar, los controles están en solo lectura (dx-state-readonly). #BtnEditar_btn pasa a edición y muestra
 *    #BtnGuardar_btn (deshabilitado hasta que algo cambie; si se revierte el cambio vuelve a deshabilitarse) y
 *    #BtnCancelarParametrosGenerales_btn ("Cerrar": sale de edición y descarta los cambios sin preguntar).
 *  - Guardar muestra el aviso "Notificación — Registro almacenado correctamente." (botón Aceptar) y vuelve a modo
 *    consulta. El primer clic sobre Guardar a veces solo muestra el tooltip "Guardar (Ctrl + G)": se reintenta.
 *  - Los grids (Mensajes, Plantillas, Nómina > Dispositivos, Pos > Pendientes) usan el popup "Edit form" y cada
 *    fila se guarda sola ("Registro almacenado con éxito" / "Registro eliminado con éxito"), sin el Guardar general.
 */

/**
 * Varias etiquetas se ven con asteriscos literales ("**Superior**", "**Agrupa Sección**"): Markdown sin
 * interpretar. Con true la prueba los ignora al comparar; con false la prueba falla mientras el defecto exista.
 */
export const PERMITIR_ASTERISCOS = true;

/**
 * Al abrir y cerrar algunas listas (sin elegir nada) el ERP habilita Guardar aunque el valor visible no cambie
 * (visto el 02-nov-2026 en General, Administrativo, Pos y PH). Con true la prueba lo registra como [AVISO] en la
 * consola y sigue; con false la prueba falla con la lista de esos controles.
 */
export const PERMITIR_GUARDAR_SIN_CAMBIOS = true;

const btnEditar = page => page.locator('#BtnEditar_btn');
const btnGuardar = page => page.locator('#BtnGuardar_btn');
const btnCerrar = page => page.locator('#BtnCancelarParametrosGenerales_btn');
const avisoVisible = page => page.locator('.swal2-popup').filter({ visible: true });
const btnAceptarAviso = page => page.locator('button.swal2-confirm').filter({ visible: true });
const overlayVisible = page => page.locator('.dx-overlay-content').filter({ visible: true });

/** RegExp para toHaveClass: la clase indicada dentro del atributo class (equivale a hasClass de TestCafe). */
const conClase = clase => new RegExp(`(^|\\s)${escaparRegex(clase)}(\\s|$)`);

/** Lectura inmediata de hasClass sobre el primer elemento (espera a que exista, como TestCafe). */
const tieneClase = async (locator, clase) => conClase(clase).test((await locator.first().getAttribute('class')) || '');

/** Ancestro más cercano que tiene la clase (equivale a .parent('.clase') de TestCafe). */
const ancestroConClase = (locator, clase) =>
    locator.locator(`xpath=ancestor::*[contains(concat(" ", normalize-space(@class), " "), " ${clase} ")][1]`);

/** Control de un parámetro por su data-testid (es igual a su id). */
export const control360 = (page, id) => page.locator(`[data-testid="${id}"]`).nth(0);
export const inputControl360 = (page, id) => control360(page, id).locator('.dx-texteditor-input');

const normalizar = texto => String(texto ?? '').replace(/\s+/g, ' ').trim();
const sinAsteriscos = texto => normalizar(String(texto ?? '').replace(/\*\*/g, ''));

/** Abre Herramientas > Parámetros y espera las pestañas. */
export async function abrirParametros360(page) {
    await abrirHerramientas360(page, 'Parámetros');
    await expect(page.locator('#tabs_parametros_Admin').first(), 'No abrió Herramientas > Parámetros')
        .toBeAttached({ timeout: 30000 });
    await expect(btnEditar(page).first(), 'No apareció el botón Editar de Parámetros')
        .toBeAttached({ timeout: 30000 });
}

/** Pasa a modo edición (si no lo está). */
export async function editarParametros360(page) {
    if (!await existe(btnGuardar(page).filter({ visible: true }))) {
        await btnEditar(page).first().click();
    }
    await expect(btnGuardar(page).filter({ visible: true }).first(), 'No se pasó a modo edición (no aparece Guardar)')
        .toBeAttached({ timeout: 15000 });
}

/** Sale de edición con "Cerrar" (descarta lo que no se haya guardado). */
export async function cerrarEdicionParametros360(page) {
    if (await existe(btnCerrar(page).filter({ visible: true }))) {
        await btnCerrar(page).filter({ visible: true }).first().click();
    }
    await expect(btnEditar(page).filter({ visible: true }).first(), 'No se salió del modo edición')
        .toBeAttached({ timeout: 15000 });
}

/** Guardar general: espera "Registro almacenado correctamente." y lo acepta. */
export async function guardarParametros360(page) {
    await expect(btnGuardar(page).first(), 'Guardar está deshabilitado: no hay cambios para guardar')
        .not.toHaveClass(conClase('dx-state-disabled'), { timeout: 10000 });
    // 01-nov-2026: el aviso de éxito no siempre dice "almacenado correctamente" y después del primer clic el botón
    // Guardar desaparece (la pantalla vuelve a consulta). Solo se reintenta si el botón sigue visible y no salió aviso.
    const exito = /almacenad|actualizad|guardad|con [eé]xito|correctamente/i;
    const guardarVisible = btnGuardar(page).filter({ visible: true });
    for (let intento = 0; intento < 3; intento++) {
        if (await existe(avisoVisible(page)) || !await existe(guardarVisible)) {
            break;
        }
        await btnGuardar(page).first().click();
        // El primer clic a veces solo muestra el tooltip del botón
        for (const inicio = Date.now(); Date.now() - inicio < 8000;) {
            if (await existe(avisoVisible(page)) || !await existe(guardarVisible)) break;
            await page.waitForTimeout(300);
        }
    }
    if (await existe(avisoVisible(page), 5000)) {
        const texto = normalizar(await avisoVisible(page).first().innerText());
        if (await existe(btnAceptarAviso(page))) {
            await btnAceptarAviso(page).first().click();
        }
        expect(exito.test(texto), `Al guardar los parámetros salió: ${texto}`).toBeTruthy();
    }
    await expect(btnEditar(page).filter({ visible: true }).first(), 'Después de guardar no volvió a modo consulta')
        .toBeAttached({ timeout: 15000 });
}

/** Abre la pestaña (clave de PESTANAS_PARAMETROS) y, si se indica, la subpestaña; valida que quede seleccionada. */
export async function abrirPestanaParametros360(page, clave, subpestanaId = null) {
    const pestana = page.locator(`#tabs_parametros_${clave}`);
    const contenido = page.locator(`#tabs_parametros_content_${clave}`);
    await expect(pestana.first(), `No existe la pestaña ${clave} en Parámetros`).toBeAttached({ timeout: 15000 });
    await pestana.first().click();
    // 01-nov-2026: algunas pestañas (Defecto, Mensajes, Plantilla) no tienen #tabs_parametros_content_<Clave>;
    // en ese caso se valida que la pestaña quede seleccionada.
    if (await existe(contenido, 3000)) {
        await expect(ancestroConClase(contenido.first(), 'dx-multiview-item').first(), `No se abrió la pestaña ${clave}`)
            .toHaveClass(conClase('dx-item-selected'), { timeout: 10000 });
    } else {
        const marcada = page.locator('.dx-tab-selected, [aria-selected="true"]');
        const contenedorPestana = pestana.locator('xpath=ancestor::*').and(page.locator('.dx-tab, [role="tab"]'));
        let seleccionada = false;
        for (const inicio = Date.now(); !seleccionada && Date.now() - inicio < 10000;) {
            seleccionada = await existe(pestana.and(marcada)) || await existe(contenedorPestana.and(marcada));
            if (!seleccionada) await page.waitForTimeout(500);
        }
        expect(seleccionada, `No se abrió la pestaña ${clave}`).toBeTruthy();
        await page.waitForTimeout(1500);
    }
    if (subpestanaId) {
        const sub = page.locator(`#${subpestanaId}`);
        const subContenido = page.locator(`#${subpestanaId.replace(/_([^_]+)$/, '_content_$1')}`);
        await expect(sub.first(), `No existe la subpestaña ${subpestanaId}`).toBeAttached({ timeout: 10000 });
        await sub.first().click();
        await expect(ancestroConClase(subContenido.first(), 'dx-multiview-item').first(), `No se abrió la subpestaña ${subpestanaId}`)
            .toHaveClass(conClase('dx-item-selected'), { timeout: 10000 });
    }
}

/** Datos de los controles en el navegador: etiqueta, opciones, estado. */
const leerControles = (page, ids, contenidoId) => page.evaluate(({ ids, contenidoId }) => {
    const texto = nodo => (nodo ? nodo.textContent : '').replace(/\s+/g, ' ').trim();
    const contenido = document.getElementById(contenidoId);
    const secciones = contenido
        ? Array.from(contenido.querySelectorAll('.erp-form-section-title')).map(texto)
        : [];
    const controles = ids.map(id => {
        const e = document.querySelector(`[data-testid="${id}"]`) || document.getElementById(id);
        if (!e) {
            return { id, existe: false };
        }
        const clases = e.className || '';
        let etiqueta = '';
        if (/dx-checkbox|dx-switch/.test(clases)) {
            etiqueta = texto(e.querySelector('.dx-checkbox-text, .dx-switch-text'));
        } else if (!/dx-radiogroup/.test(clases)) {
            etiqueta = texto(e.querySelector('.dx-label'));
        }
        return {
            id,
            existe: true,
            enContenido: contenido ? contenido.contains(e) : true,
            etiqueta,
            opciones: Array.from(e.querySelectorAll('.dx-radiobutton .dx-item-content')).map(texto),
            deshabilitado: /dx-state-disabled/.test(clases),
            soloLectura: /dx-state-readonly/.test(clases) || e.getAttribute('aria-readonly') === 'true'
        };
    });
    return { secciones, controles };
}, { ids, contenidoId });

/**
 * Valida que existan los parámetros de la subpestaña con su nombre (etiqueta), sus opciones (radio) y la sección.
 * Devuelve los campos del inventario.
 */
export async function validarNombresParametros360(page, subpestana) {
    const campos = camposDe(subpestana);
    const { secciones, controles } = await leerControles(page, campos.map(c => c.id), subpestana.contenido);
    const faltantes = [];
    const errores = [];
    campos.forEach((campo, i) => {
        const real = controles[i];
        if (!real.existe || !real.enContenido) {
            faltantes.push(`${campo.etiqueta || campo.id} (${campo.id})`);
            return;
        }
        if (campo.etiqueta && campo.tipo !== 'radiogroup') {
            const esperado = sinAsteriscos(campo.etiqueta);
            const visto = PERMITIR_ASTERISCOS ? sinAsteriscos(real.etiqueta) : normalizar(real.etiqueta);
            if (visto !== esperado) {
                errores.push(`${campo.id}: se esperaba "${esperado}" y se ve "${normalizar(real.etiqueta)}"`);
            }
        }
        if (campo.opciones.length && real.opciones.join('|') !== campo.opciones.join('|')) {
            errores.push(`${campo.id}: opciones [${real.opciones.join(', ')}], se esperaban [${campo.opciones.join(', ')}]`);
        }
        if (campo.seccion && !secciones.some(s => sinAsteriscos(s) === sinAsteriscos(campo.seccion))) {
            errores.push(`${campo.id}: no se encontró la sección "${campo.seccion}"`);
        }
    });
    expect(faltantes, `Parámetros que no aparecen en ${subpestana.contenido}: ${faltantes.join('; ')}`).toEqual([]);
    expect(errores, `Nombres que no coinciden en ${subpestana.contenido}: ${errores.join(' | ')}`).toEqual([]);
    return campos;
}

/** Sin editar, los controles deben estar en solo lectura. */
export async function validarSoloLecturaParametros360(page, subpestana) {
    const campos = camposDe(subpestana);
    const { controles } = await leerControles(page, campos.map(c => c.id), subpestana.contenido);
    const editables = controles.filter(c => c.existe && !c.soloLectura && !c.deshabilitado).map(c => c.id);
    expect(editables, `Sin pulsar Editar estos parámetros se pueden modificar: ${editables.join(', ')}`).toEqual([]);
}

/** Cierra la lista de un lookup/fecha con Esc y valida que se cierre. */
async function cerrarListaAbierta(page, campo) {
    await page.keyboard.press('Escape');
    await expect(overlayVisible(page), `No se cerró la lista de ${campo.id}`).toHaveCount(0, { timeout: 5000 });
}

/**
 * Pulsa un control en modo edición y valida que responda, sin dejar cambios:
 *  - checkbox: dos clics (cambia y vuelve a su valor).
 *  - radiogroup: clic sobre la opción que ya está marcada.
 *  - lookup / datebox: abre la lista y la cierra con Esc (el valor no cambia).
 *  - textbox / numberbox / textarea: clic y queda con el foco.
 * Los marcados como deshabilitados (D) solo se valida que sigan deshabilitados.
 */
export async function pulsarParametro360(page, campo) {
    const sel = control360(page, campo.id);
    const nombre = campo.etiqueta ? `"${sinAsteriscos(campo.etiqueta)}" (${campo.id})` : campo.id;

    if (campo.deshabilitado) {
        await expect(sel, `${nombre} debería estar deshabilitado`).toHaveClass(conClase('dx-state-disabled'));
        return;
    }
    await expect(sel, `${nombre} está deshabilitado en modo edición`).not.toHaveClass(conClase('dx-state-disabled'));
    await expect(sel, `${nombre} sigue en solo lectura en modo edición`).not.toHaveClass(conClase('dx-state-readonly'));

    switch (campo.tipo) {
    case 'checkbox':
    case 'switch': {
        const antes = await sel.getAttribute('aria-checked');
        const icono = sel.locator('.dx-checkbox-icon, .dx-switch-handle').nth(0);
        await icono.click();
        await expect.poll(() => sel.getAttribute('aria-checked'), { message: `${nombre} no cambió al pulsarlo`, timeout: 5000 })
            .not.toBe(antes);
        await icono.click();
        await expect.poll(() => sel.getAttribute('aria-checked'), { message: `${nombre} no volvió a su valor`, timeout: 5000 })
            .toBe(antes);
        break;
    }
    case 'radiogroup': {
        const marcada = sel.locator('.dx-radiobutton.dx-radiobutton-checked');
        const opcion = await existe(marcada) ? marcada.first() : sel.locator('.dx-radiobutton').nth(0);
        const texto = normalizar(await opcion.textContent());
        await opcion.locator('.dx-radiobutton-icon').first().click();
        if (await existe(marcada)) {
            expect(normalizar(await sel.locator('.dx-radiobutton.dx-radiobutton-checked').first().textContent()),
                `${nombre} cambió de opción al pulsar la que ya estaba marcada`).toEqual(texto);
        } else {
            // No había opción marcada: se acepta que quede la primera; Cerrar descarta el cambio
            await expect(sel.locator('.dx-radiobutton.dx-radiobutton-checked').first(), `${nombre} no respondió al clic`)
                .toBeAttached();
        }
        break;
    }
    case 'lookup':
    case 'selectbox':
    case 'datebox':
    case 'tagbox': {
        // Los lookups se abren con el campo; las fechas solo con su botón de calendario (revisado el 29-oct-2026)
        const campoVisible = sel.locator('.dx-lookup-field, .dx-dropdowneditor-input-wrapper').nth(0);
        const abridor = campo.tipo === 'lookup' ? campoVisible : sel.locator('.dx-dropdowneditor-button').nth(0);
        // Los dx-lookup no tienen .dx-texteditor-input: leer sin fallar cuando no existe (01-nov-2026)
        const valorVisible = async () => {
            const input = sel.locator('.dx-texteditor-input').nth(0);
            return normalizar(await existe(campoVisible) ? await campoVisible.textContent() : '') +
                normalizar(await existe(input) ? await input.inputValue() : '');
        };
        const antes = await valorVisible();
        await abridor.click();
        await expect(overlayVisible(page).first(), `${nombre} no abrió su lista al pulsarlo`).toBeAttached({ timeout: 10000 });
        await cerrarListaAbierta(page, campo);
        const despues = await valorVisible();
        expect(despues, `${nombre} cambió de valor al abrir y cerrar la lista`).toEqual(antes);
        break;
    }
    default: {
        const input = sel.locator('.dx-texteditor-input').nth(0);
        await input.click();
        await expect(input, `${nombre} no recibió el foco al pulsarlo`).toBeFocused();
    }
    }
}

/**
 * Prueba completa de una pestaña: nombres, solo lectura sin editar, clic en cada parámetro en modo edición
 * y verificación de que no quedó ningún cambio (Guardar sigue deshabilitado). Sale con Cerrar.
 */
export async function validarPestanaParametros360(page, clave) {
    const pestana = PESTANAS_PARAMETROS[clave];
    expect(pestana, `La pestaña ${clave} no está en el inventario`).toBeTruthy();

    await cerrarEdicionParametros360(page);
    for (const subpestana of pestana.subpestanas) {
        if (!camposDe(subpestana).length) {
            continue;
        }
        await abrirPestanaParametros360(page, clave, subpestana.id);
        await validarNombresParametros360(page, subpestana);
        await validarSoloLecturaParametros360(page, subpestana);
    }

    await editarParametros360(page);
    const habilitanGuardar = [];
    for (const subpestana of pestana.subpestanas) {
        const campos = camposDe(subpestana);
        if (!campos.length) {
            continue;
        }
        await abrirPestanaParametros360(page, clave, subpestana.id);
        for (const campo of campos) {
            await pulsarParametro360(page, campo);
            // 02-nov-2026: algunos controles habilitan Guardar con solo abrir y cerrar su lista, aunque el valor visible
            // no cambie. Se anota cuál fue y se descarta con Cerrar para que no afecte a los siguientes.
            if (!await tieneClase(btnGuardar(page), 'dx-state-disabled')) {
                habilitanGuardar.push(campo.etiqueta ? `${sinAsteriscos(campo.etiqueta)} (${campo.id})` : campo.id);
                await cerrarEdicionParametros360(page);
                await editarParametros360(page);
                await abrirPestanaParametros360(page, clave, subpestana.id);
            }
        }
    }
    if (habilitanGuardar.length) {
        const aviso = `${pestana.nombre}: Guardar se habilitó sin cambiar ningún valor al pulsar ${habilitanGuardar.join(', ')}`;
        if (PERMITIR_GUARDAR_SIN_CAMBIOS) {
            console.log(`[AVISO] ${aviso}`);
        } else {
            expect(false, aviso).toBeTruthy();
        }
    }
    await cerrarEdicionParametros360(page);
}

/* ------------------------------------------------------------------ Lectura / escritura de valores */

/** Valor visible de un parámetro: texto (textbox/numberbox), opción (lookup/radio) o 'true'/'false' (checkbox). */
export async function leerParametro360(page, id) {
    const sel = control360(page, id);
    await expect(sel, `No existe el parámetro ${id}`).toBeAttached({ timeout: 10000 });
    const clases = (await sel.getAttribute('class')) || '';
    if (/dx-checkbox|dx-switch/.test(clases)) {
        return await sel.getAttribute('aria-checked');
    }
    if (/dx-radiogroup/.test(clases)) {
        const marcada = sel.locator('.dx-radiobutton.dx-radiobutton-checked');
        return await existe(marcada) ? normalizar(await marcada.first().textContent()) : '';
    }
    if (/dx-lookup/.test(clases)) {
        return normalizar(await sel.locator('.dx-lookup-field').first().textContent());
    }
    return await sel.locator('.dx-texteditor-input').nth(0).inputValue();
}

/** Escribe en un textbox/numberbox (reemplaza el contenido y sale con Tab). */
export async function escribirParametro360(page, id, valor) {
    const input = inputControl360(page, id).nth(0);
    await expect(input, `No existe el parámetro ${id}`).toBeAttached({ timeout: 10000 });
    // 02-nov-2026: al pasar a edición la columna del control puede quedar unos segundos con visibility:hidden
    await expect(control360(page, id), `El parámetro ${id} no está visible en la pantalla`).toBeVisible({ timeout: 15000 });
    if (String(valor) === '') {
        // Restaurar un valor que estaba vacío: solo se borra (typeText no acepta texto vacío)
        await (await esVisible(input) ? input : control360(page, id)).click();
        await page.keyboard.press('Control+A');
        await page.keyboard.press('Delete');
        await page.keyboard.press('Tab');
        await expect(input, `No quedó vacío ${id}`).toHaveValue('', { timeout: 5000 });
        return;
    }
    if (await esVisible(input)) {
        await input.click();
        await page.keyboard.press('Control+A');
        await page.keyboard.press('Delete');
        await escribir(input, String(valor));
        await page.keyboard.press('Tab');
        return;
    }
    // 01-nov-2026: algunos numberbox (p. ej. Contable > Decimales) tienen el input dentro de un contenedor con
    // visibility:hidden. Se pulsa el control y se escribe con el teclado (tecla por tecla, como pressKey).
    await control360(page, id).click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Delete');
    await page.keyboard.type(String(valor));
    await page.keyboard.press('Tab');
    await expect(input, `No quedó "${valor}" en ${id}`).toHaveValue(String(valor), { timeout: 5000 });
}

/** Deja un checkbox en el estado indicado (true/false). */
export async function marcarParametro360(page, id, marcado) {
    const sel = control360(page, id);
    if ((await sel.getAttribute('aria-checked')) !== String(Boolean(marcado))) {
        await sel.locator('.dx-checkbox-icon').first().click();
    }
    await expect(sel, `No quedó ${marcado ? 'marcado' : 'desmarcado'} ${id}`)
        .toHaveAttribute('aria-checked', String(Boolean(marcado)));
}

/** Elige una opción de un radiogroup por su texto. */
export async function elegirOpcionParametro360(page, id, opcion) {
    const radio = control360(page, id).locator('.dx-radiobutton').filter({ hasText: textoExacto(opcion) }).first();
    await expect(radio, `No existe la opción "${opcion}" en ${id}`).toBeAttached();
    await radio.locator('.dx-radiobutton-icon').first().click();
    await expect(radio, `No quedó marcada la opción "${opcion}" en ${id}`).toHaveClass(conClase('dx-radiobutton-checked'));
}

/**
 * Elige una opción de un lookup del formulario. `opcion` puede ser el texto completo o el comienzo
 * (p. ej. el código). Si la lista tiene buscador, escribe `filtro` (por defecto la opción) para encontrarla.
 */
export async function elegirLookupParametro360(page, id, opcion, filtro = opcion) {
    const sel = control360(page, id);
    await sel.locator('.dx-lookup-field').first().click();
    const lista = overlayVisible(page).locator('.dx-list-item');
    const buscador = overlayVisible(page).locator('.dx-texteditor-input');
    if (filtro && await existe(buscador, 3000)) {
        await escribir(buscador.nth(0), String(filtro));
    }
    // Texto del ítem que comienza por la opción (sin distinguir mayúsculas ni espacios repetidos)
    const buscada = normalizar(opcion).split(' ').map(escaparRegex).join('\\s+');
    const candidata = lista.filter({ hasText: new RegExp(`^\\s*${buscada}`, 'i') });
    await expect(candidata.first(), `No apareció "${opcion}" en la lista de ${id}`).toBeAttached({ timeout: 10000 });
    await candidata.nth(0).click();
    await expect(overlayVisible(page), `No se cerró la lista de ${id}`).toHaveCount(0, { timeout: 5000 });
}

/**
 * Cambia varios parámetros, guarda, recarga la pantalla, valida lo guardado y restaura los valores originales.
 * cambios: [{ id, tipo: 'texto'|'check'|'radio'|'lookup', valor, esperado?, restaurar? }]
 *  - esperado: lo que debe mostrarse después de guardar (si el ERP lo formatea; por defecto `valor`).
 *  - Los valores originales se leen antes de cambiar, así que se restaura exactamente lo que había.
 */
export async function cambiarGuardarYRestaurar360(page, clave, subpestanaId, cambios) {
    await cerrarEdicionParametros360(page);
    await abrirPestanaParametros360(page, clave, subpestanaId);
    const originales = {};
    for (const c of cambios) {
        originales[c.id] = await leerParametro360(page, c.id);
    }

    const aplicar = async (c, valor) => {
        if (c.tipo === 'check') await marcarParametro360(page, c.id, valor === true || valor === 'true');
        else if (c.tipo === 'radio') await elegirOpcionParametro360(page, c.id, valor);
        else if (c.tipo === 'lookup') await elegirLookupParametro360(page, c.id, valor, c.filtro);
        else await escribirParametro360(page, c.id, valor);
    };

    // 14-dic-2026: si el paso 1 o 2 falla, igual se restauran los valores originales (antes quedaban
    // cambiados, p. ej. los nombres de Parámetro 1 de terceros/documentos en TerParQA2/DocParQA2).
    const aplicados = [];
    let fallo = null;
    try {
        // 1) Cambiar y guardar (si el valor de prueba ya es el actual, se usa el alterno)
        await editarParametros360(page);
        await abrirPestanaParametros360(page, clave, subpestanaId);
        for (const c of cambios) {
            let valor = c.valor;
            if (c.tipo === 'check') {
                valor = originales[c.id] !== 'true';
            } else if (normalizar(originales[c.id]) === normalizar(c.esperado ?? c.valor) && c.alterno !== undefined) {
                valor = c.alterno;
            }
            await aplicar(c, valor);
            aplicados.push({ ...c, valorAplicado: valor });
        }
        await guardarParametros360(page);

        // 2) Validar lo guardado después de reabrir la pestaña
        await abrirPestanaParametros360(page, clave, subpestanaId);
        for (const c of aplicados) {
            const visto = normalizar(await leerParametro360(page, c.id));
            const esperado = c.tipo === 'check'
                ? String(c.valorAplicado)
                : normalizar(c.valorAplicado === c.valor ? (c.esperado ?? c.valor) : (c.esperadoAlterno ?? c.alterno));
            if (c.tipo === 'lookup') {
                expect(visto.toLowerCase().startsWith(esperado.toLowerCase()),
                    `No se guardó ${c.id}: se ve "${visto}", se esperaba "${esperado}"`).toBeTruthy();
            } else {
                expect(visto, `No se guardó ${c.id}`).toEqual(esperado);
            }
        }
    } catch (e) {
        fallo = e;
    }

    // 3) Restaurar los valores originales
    try {
        if (fallo) await cerrarEdicionParametros360(page);
        await editarParametros360(page);
        await abrirPestanaParametros360(page, clave, subpestanaId);
        for (const c of aplicados) {
            const original = originales[c.id];
            if (c.tipo === 'check') await aplicar(c, original === 'true');
            else if (c.tipo === 'lookup' || c.tipo === 'radio') {
                // Sin valor original no hay opción que volver a elegir
                if (original) await aplicar({ ...c, filtro: original.split(' - ')[0] }, original);
            } else await aplicar(c, original);
        }
        if (!await tieneClase(btnGuardar(page), 'dx-state-disabled')) {
            await guardarParametros360(page);
        } else {
            await cerrarEdicionParametros360(page);
        }
    } catch (e) {
        if (!fallo) throw e;
    }
    if (fallo) throw fallo;
    await abrirPestanaParametros360(page, clave, subpestanaId);
    for (const c of aplicados) {
        const visto = normalizar(await leerParametro360(page, c.id));
        expect(visto, `No se restauró ${c.id} a su valor original`).toEqual(normalizar(originales[c.id]));
    }
}

/* ------------------------------------------------------------------ Grids (popup "Edit form") */

const gridParametros = (page, gridId) => page.locator(`[data-testid="${gridId}"], #${gridId}`).filter({ visible: true }).nth(0);

/** Popup "Edit form" visible de los grids. En TestCafe era una constante; aquí recibe `page` (contrato, punto 3). */
export const popupEdicionParametros = page => page.locator('.dx-overlay-content[aria-label="Edit form"]').filter({ visible: true });
const errorPopup = page => popupEdicionParametros(page).locator('.erp-form-error__text');

/** Fila del grid que tiene una celda con exactamente ese texto. */
export const filaGridParametros = (page, gridId, texto) =>
    gridParametros(page, gridId)
        .locator('.dx-datagrid-rowsview tr.dx-data-row')
        .filter({ has: page.locator('td').filter({ hasText: textoExacto(String(texto)) }) });

/** Valida los títulos de las columnas del grid. */
export async function validarColumnasGrid360(page, gridId, columnas) {
    const grid = gridParametros(page, gridId);
    await expect(grid, `No apareció el grid ${gridId}`).toBeAttached({ timeout: 15000 });
    const vistas = [];
    const encabezados = grid.locator('.dx-datagrid-headers .dx-header-row td');
    const total = await encabezados.count();
    for (let i = 0; i < total; i++) {
        const texto = normalizar(await encabezados.nth(i).textContent());
        if (texto) vistas.push(texto);
    }
    expect(vistas, `Columnas del grid ${gridId}`).toEqual(columnas);
}

/** Pulsa "Agregar una fila" y espera el popup. */
export async function agregarFilaGrid360(page, gridId) {
    const boton = gridParametros(page, gridId).locator('.dx-datagrid-header-panel [aria-label="Agregar una fila"]');
    await expect(boton.first(), `No está el botón "Agregar una fila" en ${gridId}`).toBeAttached({ timeout: 10000 });
    await boton.first().click();
    await expect(popupEdicionParametros(page).first(), `No abrió el formulario para agregar en ${gridId}`)
        .toBeAttached({ timeout: 10000 });
}

/** Abre Editar en la fila que tiene el texto indicado. */
export async function editarFilaGrid360(page, gridId, texto) {
    const fila = filaGridParametros(page, gridId, texto);
    await expect(fila.first(), `No se encontró la fila "${texto}" en ${gridId}`).toBeAttached({ timeout: 15000 });
    await fila.first().locator('[aria-label="Editar"]').first().click();
    await expect(popupEdicionParametros(page).first(), `No abrió el formulario para editar "${texto}"`)
        .toBeAttached({ timeout: 10000 });
}

/** Escribe en un campo del popup por el final de su id (p. ej. 'StrTitulo'); sirve para input y textarea. */
export async function escribirCampoPopupParametros(page, campo, valor) {
    const input = popupEdicionParametros(page).locator(`input[id$="_${campo}"], textarea[id$="_${campo}"]`).nth(0);
    await expect(input, `No apareció el campo ${campo} en el formulario`).toBeAttached({ timeout: 10000 });
    await escribir(input, String(valor));
    await page.keyboard.press('Tab');
    await expect(input, `No quedó "${valor}" en ${campo}`).toHaveValue(String(valor));
}

/** Elige una opción del lookup del popup (índice 0 = primer lookup del formulario). */
export async function elegirLookupPopupParametros(page, opcion, indice = 0) {
    const lookup = popupEdicionParametros(page).locator('.dx-lookup').nth(indice);
    await lookup.locator('.dx-lookup-field').first().click();
    const item = overlayVisible(page).locator('.dx-list-item').filter({ hasText: textoExacto(opcion) });
    await expect(item.first(), `No está la opción "${opcion}" en la lista del formulario`).toBeAttached({ timeout: 10000 });
    await item.first().click();
    await expect(lookup.locator('.dx-lookup-field').filter({ hasText: textoExacto(opcion) }).first(),
        `No quedó "${opcion}" en el formulario`).toBeAttached({ timeout: 5000 });
}

/**
 * Abre el lookup del popup y elige la primera opción que no esté en `usadas` (p. ej. tipos que ya tienen fila).
 * Devuelve la opción elegida, o null si todas están usadas (en ese caso cierra el formulario sin guardar).
 */
export async function elegirOpcionLibrePopupParametros(page, usadas, indice = 0) {
    const lookup = popupEdicionParametros(page).locator('.dx-lookup').nth(indice);
    await lookup.locator('.dx-lookup-field').first().click();
    const items = overlayVisible(page).locator('.dx-list-item');
    await expect(items.first(), 'La lista del formulario no tiene opciones').toBeAttached({ timeout: 10000 });
    const total = await items.count();
    for (let i = 0; i < total; i++) {
        const texto = normalizar(await items.nth(i).textContent());
        if (!usadas.map(normalizar).includes(texto)) {
            await items.nth(i).click();
            await expect(lookup.locator('.dx-lookup-field').filter({ hasText: textoExacto(texto) }).first(),
                `No quedó "${texto}" en el formulario`).toBeAttached({ timeout: 5000 });
            return texto;
        }
    }
    // Todas usadas: se cierra la lista y luego el formulario
    const cancelar = overlayVisible(page).locator('.dx-button').filter({ hasText: /^\s*Cancelar\s*$/ });
    if (await existe(cancelar)) {
        await cancelar.nth(0).click();
    }
    await cerrarPopupParametros(page);
    return null;
}

/** Guardar del popup: espera que se cierre; si no, falla con el mensaje de error del formulario. */
export async function guardarPopupParametros(page) {
    const popup = popupEdicionParametros(page);
    const guardar = popup.locator('.dx-button[aria-label="Guardar"]');
    for (let intento = 0; intento < 2 && await existe(popup); intento++) {
        await guardar.first().click();
        const inicio = Date.now();
        while (await existe(popup) && !await existe(errorPopup(page)) && Date.now() - inicio < 15000) {
            await page.waitForTimeout(300);
        }
        if (await existe(errorPopup(page))) {
            expect(false, `El formulario no guardó: ${normalizar(await errorPopup(page).first().innerText())}`).toBeTruthy();
        }
    }
    await expect(popup, 'El formulario no se cerró al guardar').toHaveCount(0);
}

/** Cerrar del popup sin guardar. */
export async function cerrarPopupParametros(page) {
    const popup = popupEdicionParametros(page);
    if (await existe(popup)) {
        await popup.locator('.dx-button[aria-label="Cerrar"]').first().click();
        await expect(popup, 'El formulario no se cerró').toHaveCount(0, { timeout: 10000 });
    }
}

/** Elimina la fila (Eliminar + confirmar) y valida que desaparezca. */
export async function eliminarFilaGridParametros360(page, gridId, texto) {
    const fila = filaGridParametros(page, gridId, texto);
    await expect(fila.first(), `No se encontró la fila "${texto}" en ${gridId}`).toBeAttached({ timeout: 15000 });
    await fila.first().locator('[aria-label="Eliminar"]').first().click();
    await expect(avisoVisible(page).filter({ hasText: /Eliminar registro/i }).first(), 'No apareció la confirmación de eliminar')
        .toBeAttached({ timeout: 10000 });
    await btnAceptarAviso(page).first().click();
    await expect(fila, `La fila "${texto}" sigue en ${gridId} después de eliminarla`).toHaveCount(0, { timeout: 15000 });
}

/** Elimina la fila si existe (limpieza de corridas anteriores). */
export async function eliminarFilaSiExisteParametros360(page, gridId, texto) {
    if (await existe(filaGridParametros(page, gridId, texto), 5000)) {
        await eliminarFilaGridParametros360(page, gridId, texto);
    }
}

/** Textos de una columna del grid (índice de celda, 0 = primera). */
export async function textosColumnaGrid360(page, gridId, indiceCelda) {
    const filas = gridParametros(page, gridId).locator('.dx-datagrid-rowsview tr.dx-data-row');
    const textos = [];
    const total = await filas.count();
    for (let i = 0; i < total; i++) {
        textos.push(normalizar(await filas.nth(i).locator('td').nth(indiceCelda).textContent()));
    }
    return textos;
}
