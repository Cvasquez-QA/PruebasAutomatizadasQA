import path from 'path';
import { expect, test } from '@playwright/test';
import { esperaInformacion } from './esperaInformacion.js';

/** Mismo valor que Funciones/esperaInformacion.js. Editarlo allí cambia todas las pruebas. */
export { esperaInformacion };

/** Espera esperaInformacion segundos después de abrir un maestro o un movimiento. */
const esperarInformacion = async page => {
    const segundos = Number(esperaInformacion) || 0;
    if (segundos > 0) {
        await page.waitForTimeout(segundos * 1000);
    }
};

/**
 * Helpers Playwright para mi.hgi360.com (ERP web en React).
 * Equivalen a HelpersHgi360Web.js (TestCafe) y reciben `page` en lugar de `t`.
 * Usan los selectores de esa versión: data-testid en los grids, aria-label
 * en las acciones de fila, placeholders en el login y el menú lateral
 * #ErpSidebarModulos. No entran a iframes de pestaña.
 *
 * Lo que en TestCafe era un Selector constante o una función sin `t` que devuelve un Selector
 * (popupEdicion360, campoPopup360, filaGrid360, selectorOpcion, filtrarPorInput, leerPeriodo360...)
 * aquí recibe `page` como primer parámetro y devuelve un Locator.
 */

/* ----------------------------- utilidades ----------------------------- */

export const escaparRegex = texto => String(texto).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** RegExp para comparar el texto completo de un elemento (equivale a withExactText de TestCafe). */
export const textoExacto = texto => new RegExp(`^\\s*${escaparRegex(texto)}\\s*$`);

/** true si el locator aparece en el DOM antes de `timeout` ms. */
export const existe = async (locator, timeout = 0) => {
    if (!timeout) return (await locator.count()) > 0;
    return locator.first().waitFor({ state: 'attached', timeout }).then(() => true, () => false);
};

/** true si el locator está visible antes de `timeout` ms. */
export const esVisible = async (locator, timeout = 0) => {
    if (!timeout) return locator.first().isVisible();
    return locator.first().waitFor({ state: 'visible', timeout }).then(() => true, () => false);
};

/**
 * Escribe en un campo. Por defecto reemplaza el contenido (como typeText con replace: true);
 * con { reemplazar: false } agrega el texto al final.
 */
export const escribir = async (locator, texto, { reemplazar = true } = {}) => {
    const campo = locator.first();
    await campo.click();
    if (reemplazar) {
        await campo.press('Control+A');
        await campo.press('Backspace');
    } else {
        await campo.press('End');
    }
    await campo.pressSequentially(String(texto));
};

/** Ruta absoluta de un archivo relativo al archivo de prueba en ejecución (como setFilesToUpload). */
export const rutaArchivo = relativa => path.resolve(path.dirname(test.info().file), relativa);

/** Normaliza espacios (los nombres a veces traen doble espacio). */
const normalizar = texto => String(texto ?? '').replace(/\s+/g, ' ').trim();

/* ------------------------------ selectores ----------------------------- */

const selectorGrid = (page, gridId) => {
    const id = String(gridId).replace(/^#/, '');
    // Algunos maestros (p. ej. Empleados de Nómina) solo tienen el id, sin data-testid
    return page.locator(`[data-testid="${id}"], #${id}`).filter({ visible: true });
};

/** Confirmación del aviso nuevo (SweetAlert): el botón de la acción, p. ej. Eliminar. */
export const btnConfirmarDialogo = page => page.locator('button.swal2-confirm').filter({ visible: true });

export const filtrarPorInput = page => page.locator('.dx-overlay-content')
    .filter({ visible: true })
    .locator('.dx-texteditor-input');

export const TX_DOCUMENTO = '01FE';
export const TX_DOCUMENTO_TEXTO = '01FE - PRUEBA FACTURA DE VENTA ELECTRONICA QA';
export const TERCERO = '1000099598';
// El nombre está guardado con doble espacio entre "Vasquez" y "Suarez"; así se muestra en los combos.
export const TERCERO_TEXTO = '1000099598 - Vasquez  Suarez Camilo';
export const PRODUCTO = '010203';

export const filtrarPor = async (page, texto) => {
    await filtrarPorInput(page).first().pressSequentially(String(texto));
    await page.waitForTimeout(2000);
};

export const selectorOpcion = (page, texto) => page.locator('.dx-overlay-content')
    .filter({ visible: true })
    .locator('.dx-item-content')
    .filter({ hasText: texto });

export const seleccionarOpcion = async (page, texto) => {
    await selectorOpcion(page, texto).first().click();
};

/**
 * Abre el lookup del contenedor (p. ej. '#PuntoDeVenta_Tercero'), filtra si se indica y elige la opción:
 * primero el texto exacto, luego el que empieza por el texto y por último el que lo contiene.
 */
export const elegirEnLookup360 = async (page, contenedor, opcion, filtro = null) => {
    await page.locator(`${contenedor} .dx-lookup-field`).first().click();
    if (filtro !== null) {
        await expect(filtrarPorInput(page).first(), `No se abrió la lista de ${contenedor}`).toBeAttached({ timeout: 10000 });
        await escribir(filtrarPorInput(page), String(filtro));
        await page.waitForTimeout(2000);
    }
    const lista = page.locator('.dx-overlay-content').filter({ visible: true }).locator('.dx-list-item');
    const texto = normalizar(opcion);
    // Algunos nombres traen doble espacio: se compara con los espacios normalizados y sin mayúsculas
    const buscada = texto.toLowerCase();
    /** Índice de la opción: exacta; pasados 5 s, también la que empieza por el texto o lo contiene (-1 si no hay). */
    const indiceCandidata = async soloExacta => {
        const textos = (await lista.allTextContents()).map(valor => normalizar(valor).toLowerCase());
        const exacta = textos.findIndex(valor => valor === buscada);
        if (exacta !== -1 || soloExacta) return exacta;
        const empieza = textos.findIndex(valor => valor.indexOf(buscada) === 0);
        return empieza !== -1 ? empieza : textos.findIndex(valor => valor.indexOf(buscada) !== -1);
    };
    let indice = -1;
    for (const inicio = Date.now(); indice === -1 && Date.now() - inicio < 15000;) {
        indice = await indiceCandidata(Date.now() - inicio < 5000);
        if (indice === -1) await page.waitForTimeout(300);
    }
    expect(indice, `No apareció la opción "${texto}" en ${contenedor}`).toBeGreaterThanOrEqual(0);
    await lista.nth(indice).click();
    const textoEnCampo = new RegExp(escaparRegex(texto).replace(/ /g, '\\s+'), 'i');
    await expect(page.locator(`${contenedor} .dx-lookup-field`).filter({ hasText: textoEnCampo }).first(),
        `No quedó "${texto}" en ${contenedor}`).toBeAttached({ timeout: 10000 });
};

/* -------------------------------- grids -------------------------------- */

/** Fila del grid cuya celda tiene exactamente el texto indicado. */
export const filaGrid360 = (page, gridId, texto) =>
    selectorGrid(page, gridId)
        .locator('tr.dx-data-row')
        .filter({ has: page.locator('td').filter({ hasText: textoExacto(texto) }) });

/** Escribe en el buscador general del grid ("Buscar..."). */
export const buscarEnGrid360 = async (page, gridId, texto) => {
    const grid = selectorGrid(page, gridId);
    const campo = grid.locator('.dx-datagrid-search-panel .dx-texteditor-input');

    await expect(grid.first(), `No apareció el grid ${gridId}`).toBeAttached({ timeout: 15000 });
    await expect(campo.first(), `No apareció el buscador del grid ${gridId}`).toBeAttached({ timeout: 10000 });
    // Si se escribe antes de que el grid cargue sus datos, la búsqueda se pierde.
    // 17-nov-2026: la primera carga de Terceros (con caché limpia) llegó a tardar más de un minuto.
    // 04-dic-2026: con el grid filtrado y sin resultados (p. ej. al buscar de nuevo un registro recién eliminado)
    // no hay filas y .dx-datagrid-nodata no es visible (texto vacío): solo el paginador dice "(0 elementos)".
    // Se da por cargado si hay filas, existe .dx-datagrid-nodata o el paginador muestra el total, sin panel de carga.
    const cargado = grid.locator('tr.dx-data-row').filter({ visible: true })
        .or(grid.locator('.dx-datagrid-nodata'))
        .or(grid.locator('.dx-info').filter({ hasText: /\(\s*\d+\s+elementos?\s*\)/i }));
    const cargando = grid.locator('.dx-loadpanel-content').filter({ visible: true });
    const inicioCarga = Date.now();
    while (Date.now() - inicioCarga < 60000 && (!await existe(cargado) || await existe(cargando))) {
        await page.waitForTimeout(500);
    }
    await expect(cargado.first(), `El grid ${gridId} no terminó de cargar`).toBeAttached({ timeout: 1000 });
    await escribir(campo, texto);
    await page.waitForTimeout(1500);
};

/** Clic en el botón Nuevo del maestro abierto (#BtnNuevo<Maestro>). */
export const nuevoRegistroGrid360 = async (page, gridId) => {
    const btnNuevo = page.locator('[id^="BtnNuevo"]').filter({ visible: true });
    const esqueleto = page.locator('.erp-page-skeleton-toolbar').filter({ visible: true });

    await expect(btnNuevo.first(), `No apareció el botón Nuevo del maestro (${gridId})`)
        .toBeAttached({ timeout: 15000 });
    const inicio = Date.now();
    while (await existe(esqueleto) && Date.now() - inicio < 8000) {
        await page.waitForTimeout(400);
    }
    await page.evaluate(() => {
        document.querySelectorAll('.erp-page-skeleton-toolbar').forEach(nodo => nodo.remove());
        const btn = document.querySelector('[id^="BtnNuevo"]');
        if (btn) btn.click();
    });
};

/** Clic en una acción de la fila: 'Editar' | 'Eliminar' | 'Ver'. */
export const accionFilaGrid360 = async (page, gridId, texto, accion) => {
    const fila = filaGrid360(page, gridId, texto);
    const boton = fila.locator(`[aria-label="${accion}"]`);

    await expect(fila.first(), `No se encontró la fila "${texto}" en ${gridId}`).toBeAttached({ timeout: 15000 });
    await expect(boton.first(), `No apareció la acción "${accion}" en la fila "${texto}"`)
        .toBeAttached({ timeout: 10000 });
    await boton.first().click();
};

/** Elimina la fila indicada y valida que desaparezca. */
export const eliminarFilaGrid360 = async (page, gridId, texto) => {
    const toastError = page.locator('.erp-toast[data-type="error"], .erp-toast[data-type="warning"]').filter({ visible: true });
    const toastOk = page.locator('.erp-toast[data-type="success"]').filter({ hasText: /eliminad/i, visible: true });
    const buscador = selectorGrid(page, gridId).locator('.dx-datagrid-search-panel .dx-texteditor-input');

    await accionFilaGrid360(page, gridId, texto, 'Eliminar');
    await btnConfirmarDialogo(page).first().click({ timeout: 10000 });

    // Si la app rechaza el borrado, falla con el mensaje del toast
    if (await existe(toastError, 2000)) {
        const mensaje = normalizar(await toastError.first().innerText());
        expect(false, `No se pudo eliminar "${texto}" en ${gridId}: ${mensaje}`).toBeTruthy();
    }
    // El grid filtrado a veces sigue mostrando la fila hasta que se vuelve a buscar (p. ej. Terceros)
    await existe(toastOk, 8000);
    if (await existe(buscador)) {
        await buscarEnGrid360(page, gridId, texto);
    }
    await expect(filaGrid360(page, gridId, texto), `La fila "${texto}" sigue en ${gridId} después de eliminarla`)
        .toHaveCount(0, { timeout: 15000 });
};

/** Busca el registro en el grid y lo elimina solo si existe. */
export const eliminarFilaSiExiste360 = async (page, gridId, texto) => {
    await buscarEnGrid360(page, gridId, texto);
    // Grids grandes (p. ej. Terceros) tardan más de 4 s en filtrar
    if (await existe(filaGrid360(page, gridId, texto), 8000)) {
        await eliminarFilaGrid360(page, gridId, texto);
    }
};

/** Elimina la primera fila visible del grid y confirma el aviso. */
export const eliminarRegistroDesdeGrid = async (page, gridId) => {
    const boton = selectorGrid(page, gridId).locator('[aria-label="Eliminar"]').filter({ visible: true });

    await expect(boton.first(), `No apareció Eliminar en ${gridId}`).toBeAttached({ timeout: 10000 });
    await boton.first().click();
    await btnConfirmarDialogo(page).first().click({ timeout: 10000 });
};

/** Busca el código en el grid y elimina la fila si existe. */
export const eliminarRegistroSiExiste = async (page, gridId, codigo) => {
    await buscarEnGrid360(page, gridId, codigo);
    if (await existe(filaGrid360(page, gridId, codigo), 4000)) {
        await eliminarFilaGrid360(page, gridId, codigo);
    }
};

/* --------------------------- popup de edición --------------------------- */

/** Popup de edición visible de un grid (formulario "Edit form" de DevExtreme). */
export const popupEdicion360 = page => page.locator('.dx-overlay-content[aria-label="Edit form"]').filter({ visible: true });

/** Input del popup de edición por su campo de datos: el id del input termina en _<campo> (p. ej. IntCantidad). */
export const campoPopup360 = (page, campo) =>
    popupEdicion360(page).locator(`input.dx-texteditor-input[id$="_${campo}"]`);

/** Escribe en un campo del popup de edición y sale con Tab. */
export const escribirCampoPopup360 = async (page, campo, valor) => {
    const input = campoPopup360(page, campo);
    await expect(input.first(), `No apareció el campo ${campo} en el popup de edición`).toBeAttached({ timeout: 10000 });
    await escribir(input, valor);
    await page.keyboard.press('Tab');
};

/**
 * Guardar del popup de edición. El popup solo se cierra si el ERP acepta el registro;
 * si no se cierra, falla con el texto del resumen de errores (resumen: selector, p. ej. '#summary_AdPresupuestoVentas').
 */
export const guardarPopup360 = async (page, resumen = null) => {
    await popupEdicion360(page).locator('.dx-button[aria-label="Guardar"]').first().click();

    const inicio = Date.now();
    while (await existe(popupEdicion360(page)) && Date.now() - inicio < 30000) {
        await page.waitForTimeout(500);
    }

    let mensaje = '';
    const resumenVisible = resumen ? page.locator(resumen).filter({ visible: true }) : null;
    if (resumenVisible && await existe(resumenVisible)) {
        mensaje = await resumenVisible.first().innerText();
    }
    expect(await existe(popupEdicion360(page)),
        `El popup de edición no se cerró al guardar. ${mensaje}`.trim()).toBeFalsy();
};

/** Cerrar del popup de edición sin guardar. */
export const cerrarPopup360 = async page => {
    await popupEdicion360(page).locator('.dx-button[aria-label="Cerrar"]').first().click();
    await expect(popupEdicion360(page), 'El popup de edición no se cerró').toHaveCount(0, { timeout: 10000 });
};

/** Escribe una fecha (yyyy-MM-dd) en un DateBox y la confirma con Enter. */
export const escribirFecha360 = async (page, contenedor, fecha) => {
    const input = page.locator(`${contenedor} .dx-texteditor-input`).first();
    await escribir(input, fecha);
    await input.press('Enter');
    await expect(input, `No quedó la fecha ${fecha} en ${contenedor}`).toHaveValue(fecha);
};

/* -------------------------------- menús -------------------------------- */

export const verMasProductos360 = async page => {
    await page.locator('.erp-menu-card-vermas').nth(0).click();
};

export const verMasTerceros360 = async page => {
    await page.locator('.erp-menu-card-vermas').nth(1).click();
};

export const verMasLocalizacion360 = async page => {
    await page.locator('.erp-menu-card-vermas').nth(2).click();
};

export const verMasImpuestos360 = async page => {
    await page.locator('.erp-menu-card-vermas').nth(3).click();
};

/**
 * Opción del menú de tarjetas por su texto, sin distinguir mayúsculas (las pruebas legacy usan p. ej. 'DOCUMENTOS').
 * Prefiere la coincidencia exacta; si no hay, la que contenga el texto.
 */
const opcionMenu360 = async (page, opcion) => {
    const opciones = page.locator('#ErpMenuCardGrid .erp-menu-child-text');
    const buscada = normalizar(opcion);
    const exacta = opciones.filter({ hasText: new RegExp(`^\\s*${escaparRegex(buscada).replace(/ /g, '\\s+')}\\s*$`, 'i') });
    return await existe(exacta, 2000)
        ? exacta
        : opciones.filter({ hasText: new RegExp(escaparRegex(opcion), 'i') });
};

/** Si la opción está en una tarjeta recogida, pulsa "Ver más" de esa tarjeta. */
const expandirTarjetaMenu360 = async (page, opcion) => {
    if (await existe(opcion) && !await existe(opcion.filter({ visible: true }))) {
        const verMas = opcion.first().locator('xpath=ancestor::article[1]').locator('.erp-menu-card-vermas');
        if (await existe(verMas)) {
            await verMas.first().click();
            await page.waitForTimeout(1000);
        }
    }
};

/**
 * Pulsa el módulo del menú lateral y espera sus tarjetas. 03-nov-2026: después del login el menú lateral
 * tarda en aparecer y a veces el primer clic no carga las tarjetas: se espera y se reintenta.
 */
const abrirModulo360 = async (page, modulo) => {
    const boton = page.locator('#ErpSidebarModulos span').filter({ hasText: modulo });
    await expect(boton.first(), `No apareció el módulo ${modulo} en el menú lateral`).toBeAttached({ timeout: 30000 });
    const tarjetas = page.locator('#ErpMenuCardGrid .erp-menu-child-text');
    for (let intento = 0; intento < 3; intento++) {
        await boton.first().click();
        if (await existe(tarjetas, 15000)) {
            return;
        }
    }
    await expect(tarjetas.first(), `No cargó el menú de ${modulo}`).toBeAttached();
};

const abrirMenu360 = async (page, modulo, opcion) => {
    await abrirModulo360(page, modulo);
    const destino = await opcionMenu360(page, opcion);
    await expandirTarjetaMenu360(page, destino);

    await expect(destino.filter({ visible: true }).first(), `No se encontró "${opcion}" en el menú ${modulo}`)
        .toBeAttached({ timeout: 8000 });
    await destino.filter({ visible: true }).first().click();
    await esperarInformacion(page);
};

/**
 * Abre un maestro del menú lateral.
 * grupo (opcional): 'productos' | 'terceros' | 'localizacion' | 'impuestos'
 */
export const abrirMaestros360 = async (page, nombreMaestro, grupo = null) => {
    await abrirModulo360(page, 'Maestros');

    const opcionMenu = page.locator('#ErpMenuCardGrid .erp-menu-child-text')
        .filter({ hasText: textoExacto(nombreMaestro), visible: true });

    const yaVisible = await existe(opcionMenu, 2000);

    // 03-nov-2026: el orden y la cantidad de tarjetas con "Ver más" cambia según el usuario (p. ej. AutPos no tiene
    // la misma cantidad que AutAdmin), así que se abre el "Ver más" de la tarjeta que contiene el maestro y no uno
    // por posición. "grupo" se deja por compatibilidad.
    if (!yaVisible) {
        await expandirTarjetaMenu360(page, page.locator('#ErpMenuCardGrid .erp-menu-child-text')
            .filter({ hasText: textoExacto(nombreMaestro) }));
    }

    await expect(opcionMenu.first(),
        `No se encontró el maestro "${nombreMaestro}" en el menú (grupo=${grupo || 'ninguno'})`
    ).toBeAttached({ timeout: 8000 });
    await opcionMenu.first().click();
    await esperarInformacion(page);
};

export const abrirMovimientos360 = async (page, nombreMovimiento) => {
    await abrirMenu360(page, 'Movimientos', nombreMovimiento);
};

export const abrirMovimiento360 = abrirMovimientos360;

export const abrirHerramientas360 = async (page, nombreHerramienta) => {
    await abrirMenu360(page, 'Herramientas', nombreHerramienta);
};

/** Módulo CRM: Gestión > Contratos, Casos, Agenda, Oportunidades... */
export const abrirGestion360 = async (page, nombreOpcion) => {
    await abrirMenu360(page, 'Gestión', nombreOpcion);
};

export const abrirProcesos360 = async (page, nombreProceso) => {
    await abrirMenu360(page, 'Procesos', nombreProceso);
};

export const abrirReportes360 = async (page, nombreReporte) => {
    await abrirMenu360(page, 'Reportes', nombreReporte);
};

export const abrirUtilitarios360 = async (page, nombreUtilitario) => {
    await abrirMenu360(page, 'Utilitarios', nombreUtilitario);
};

export const abrirNominaE360 = async (page, nombreOpcion) => {
    await abrirMenu360(page, 'NominaE', nombreOpcion);
};

export const abrirAyuda360 = async (page, nombreOpcion) => {
    await abrirMenu360(page, 'Ayuda', nombreOpcion);
};

export const abrirIA360 = async (page, nombreOpcion) => {
    await abrirMenu360(page, 'IA', nombreOpcion);
};

/**
 * Menú superior (enlace + opción): IA > INTELIGENCIA ARTIFICIAL,
 * Facturación Electrónica > FACTURA E, y el mismo patrón en Procesos,
 * Herramientas, Utilitarios o Reportes cuando no usan el menú lateral.
 */
export const abrirEnlace360 = async (page, menu, opcion) => {
    await page.locator('a').filter({ hasText: menu }).first().click();
    if (opcion) {
        await page.locator('span').filter({ hasText: opcion }).first().click();
    }
    await esperarInformacion(page);
};

/** Facturación Electrónica: menú lateral si está visible; si no, el enlace superior. */
export const abrirFacturacionElectronica360 = async (page, opcion = 'FACTURA E') => {
    const lateral = page.locator('#ErpSidebarModulos span').filter({ hasText: textoExacto('Facturación Electrónica'), visible: true });
    if (await existe(lateral, 1500)) {
        await abrirMenu360(page, 'Facturación Electrónica', opcion);
        return;
    }
    await abrirEnlace360(page, 'Facturación Electrónica', opcion);
};

/** Entrada del menú lateral que abre la pantalla directo, sin tarjetas (por ejemplo Chatea con Isa). */
export const abrirOpcionLateral360 = async (page, nombre) => {
    const boton = page.locator('#ErpSidebarModulos span').filter({ hasText: textoExacto(nombre), visible: true });
    await expect(boton.first(), `No apareció ${nombre} en el menú lateral`).toBeAttached({ timeout: 30000 });
    await boton.first().click();
    await esperarInformacion(page);
};

/* ------------------------------- avisos -------------------------------- */

export async function confirmarProceso(page) {
    if (await esVisible(btnConfirmarDialogo(page))) {
        await btnConfirmarDialogo(page).first().click();
        await page.waitForTimeout(1500);
    }
}

export async function aceptarValidacionesSiExisten(page) {
    await confirmarProceso(page);
    await confirmarProceso(page);
}

/* ------------------------------- valores ------------------------------- */

export const castearValorEntero = valor => {
    const limpio = String(valor ?? '').replace(/[$\s]/g, '');
    const parteEntera = limpio.split(',')[0].replace(/\./g, '').trim();
    return parseInt(parteEntera, 10) || 0;
};

export const parseTextoNumerico = texto => castearValorEntero(texto);

/** Lee el valor numérico de un input (o su texto) y lo convierte a entero. */
export const parseValorNumerico = async (page, selector) => {
    const elemento = page.locator(selector).first();
    const valor = await elemento.evaluate(el => ('value' in el ? el.value : ''));
    if (valor !== undefined && valor !== null && String(valor).trim() !== '') {
        return castearValorEntero(valor);
    }
    return castearValorEntero(await elemento.innerText());
};

/* ------------------------------- sesión -------------------------------- */

/** Minimiza el menú lateral (botón "Minimizar menú"). Si ya está minimizado, no hace nada. */
export const minimizarMenu360 = async page => {
    const btn = page.locator('button.erp-sidebar-collapse-btn[aria-label="Minimizar menú"]').filter({ visible: true });
    if (await existe(btn)) {
        await btn.first().click();
    }
};

export const cerrarPestana360 = async page => {
    await page.locator('#TabsMenu .dx-icon.dx-icon-close.erp-tab-close').first().click();
};

export const cerrarSesion360 = async page => {
    const salir = page.locator('#divpanelmaster span').filter({ hasText: 'Cerrar sesión' });
    // Si quedó un popup abierto el primer clic solo lo cierra y el menú del usuario no se despliega
    for (let intento = 0; intento < 3 && !await esVisible(salir); intento++) {
        const popup = page.locator('.dx-popup-wrapper .dx-overlay-content').filter({ visible: true });
        if (await existe(popup)) {
            const cerrar = popup.locator('.dx-closebutton, [aria-label="close"], .dx-button')
                .filter({ hasText: /^\s*(Cancelar|Cerrar)?\s*$/ });
            await (await existe(cerrar) ? cerrar.first() : popup.locator('.dx-button').first()).click();
            await page.waitForTimeout(800);
        }
        await page.locator('#divpanelmaster .dropdown-toggle.erp-user-trigger').first().click();
        await page.waitForTimeout(800);
    }
    await salir.first().click();
};

export const ingresarAplicacion = async (page, config) => {
    await page.waitForTimeout(2000);
    const empresa = page.locator('input.dx-texteditor-input[placeholder="Identificación Empresa"]');
    const usuario = page.locator('input.dx-texteditor-input[placeholder="Usuario"]');
    const clave = page.locator('input.dx-texteditor-input[placeholder="Contraseña"]');
    const btnIngresar = page.locator('#buttonAutenticar');

    await page.waitForTimeout(3000);
    // Tras un fallo de la prueba anterior la página a veces no termina de cargar: se recarga una vez
    for (let recarga = 0; recarga < 2 && !await existe(empresa, 20000); recarga++) {
        if (config.pagina) {
            await page.goto(config.pagina);
        } else {
            await page.reload();
        }
        await page.waitForTimeout(3000);
    }
    if (!await existe(empresa, 30000)) {
        const pagina = await page.evaluate(() => `${location.href} | ${(document.body && document.body.innerText || '').replace(/\s+/g, ' ').slice(0, 200)}`);
        expect(false, `No apareció el campo Empresa en el login. Página: ${pagina}`).toBeTruthy();
    }
    await empresa.first().click();
    await empresa.first().fill(String(config.empresa));
    await page.waitForTimeout(1000);
    await usuario.first().click();
    await usuario.first().fill(String(config.usuario));
    await page.waitForTimeout(1000);
    await clave.first().click();
    await clave.first().fill(String(config.clave));
    await page.waitForTimeout(1000);
    await btnIngresar.first().click();
    await page.waitForTimeout(3000);
};

/* ----------------------------- documentos ------------------------------ */

/** Abre Movimientos > Documentos, pulsa Nuevo y elige la transacción TX_DOCUMENTO. */
const abrirNuevoDocumento360 = async page => {
    await abrirMovimientos360(page, 'Documentos');
    await expect(page.locator('.erp-page-skeleton-toolbar').filter({ visible: true })).toHaveCount(0, { timeout: 20000 });
    await page.locator('#BtnNuevoDocumento').filter({ visible: true }).first().click();
    await expect(page.locator('#Documento_Transaccion .dx-lookup-field').first(), 'No se abrió el formulario de documentos')
        .toBeVisible({ timeout: 15000 });
    await page.locator('#Documento_Transaccion .dx-lookup-field').first().click();
    await filtrarPor(page, TX_DOCUMENTO);
    await seleccionarOpcion(page, TX_DOCUMENTO_TEXTO);
};

export const eliminarDocumento360 = async (page, numeroDocumento) => {
    await abrirNuevoDocumento360(page);
    const numero = page.locator('#txtDocumento .dx-texteditor-input').first();
    await escribir(numero, numeroDocumento);
    await numero.press('Enter');
    await page.waitForTimeout(3000);
    await expect(page.locator('#Documento_Tercero').filter({ hasText: TERCERO }).first(),
        `No cargó el documento ${numeroDocumento} para eliminarlo`).toBeAttached();
    await page.locator('#BtnEliminarDocumento_btn').first().click();
    await btnConfirmarDialogo(page).first().click({ timeout: 10000 });
    await page.waitForTimeout(3000);
};

export const crearDocumento360 = async page => {
    await abrirNuevoDocumento360(page);
    await page.locator('#Documento_Tercero .dx-lookup-field').first().click();
    await filtrarPor(page, TERCERO);
    // Por el código: el nombre trae doble espacio y según el combo se ve con uno o con dos
    await seleccionarOpcion(page, new RegExp(`^\\s*${TERCERO} -`));

    // Encabezado
    await page.locator('#BtnGuardarDocumento_btn').first().click();
    await page.waitForTimeout(3000);

    // Detalle: producto, cantidad 1, valor unitario 1000.
    // Al confirmar el producto la app lo carga (~0,7 s), reinicia cantidad/valor y pasa el foco a Remesa:
    // se espera eso antes de escribir cantidad y valor.
    const producto = page.locator('#txtDocumento_Detalle_Producto_cursor_1');
    await escribir(producto, PRODUCTO);
    await producto.first().press('Enter');
    await expect(page.locator('#txtDocumento_Detalle_Producto_Remesa_1').first(), `No terminó de cargar el producto ${PRODUCTO}`)
        .toBeFocused({ timeout: 10000 });
    await page.waitForTimeout(500);
    await escribir(page.locator('#txtDocumento_Detalle_Cantidad_cursor_1'), '1');
    await escribir(page.locator('#txtDocumento_Detalle_ValorUnitario_cursor_1'), '1000');
    await page.locator('#txtDocumento_Detalle_Boton_1 .dx-icon-save').first().click();

    // El total se recalcula entre 2 y 5 s después de grabar la línea
    let valorDocumento = 0;
    for (const inicio = Date.now(); valorDocumento <= 0 && Date.now() - inicio < 15000;) {
        await page.waitForTimeout(500);
        valorDocumento = await parseValorNumerico(page, '#txtDocumento_Total .dx-texteditor-input');
    }
    expect(valorDocumento, 'El total del documento quedó en 0').toBeGreaterThan(0);

    await page.locator('#BtnGuardarDocumento_btn').first().click();
    await page.waitForTimeout(4000);

    const numeroDocumento = await page.locator('#txtDocumento .dx-texteditor-input').first().inputValue();
    expect(numeroDocumento, 'El documento no quedó con número').toBeTruthy();

    await cerrarPestana360(page);

    return { valorDocumento, numeroDocumento };
};

/**
 * En TestCafe limpiaba la caché de Chrome por CDP. En Playwright cada prueba ya arranca con un
 * contexto limpio: se deja solo por compatibilidad y no hace nada.
 */
export const limpiarCacheChromeTestCafe = async page => {
    // no-op
};

/* ----------------------------------------------------------------------------
 * Equivalentes React de helpers de HelpersHgi360Legacy.js, con el mismo nombre
 * y firma para las pruebas migradas (InconsistenciasWeb).
 * --------------------------------------------------------------------------*/

export const marcarRadioSiNoEsta = async (page, contenedor, indice = 0) => {
    const radio = page.locator(contenedor).locator('.dx-radiobutton').nth(indice);
    if (await radio.getAttribute('aria-checked') !== 'true') {
        await radio.locator('.dx-radiobutton-icon').first().click();
    }
};

export const marcarCheckboxSiNoEsta = async (page, selectorCheckbox) => {
    if (await page.locator(selectorCheckbox).first().getAttribute('aria-checked') !== 'true') {
        await page.locator(`${selectorCheckbox} .dx-checkbox-icon`).first().click();
    }
};

export const desmarcarCheckboxSiEsta = async (page, selectorCheckbox) => {
    if (await page.locator(selectorCheckbox).first().getAttribute('aria-checked') === 'true') {
        await page.locator(`${selectorCheckbox} .dx-checkbox-icon`).first().click();
    }
};

/** Elige la transacción del documento abierto (lookup #Documento_Transaccion). */
export const abrirTransaccion = async (page, texto) => {
    await page.locator('#Documento_Transaccion .dx-lookup-field').first().click();
    await filtrarPor(page, texto);
    await seleccionarOpcion(page, texto);
};

/** Escribe el número en el campo Documento y lo carga con Enter. */
export const buscarConsecutivoDoc = async (page, numero) => {
    const campo = page.locator('#txtDocumento .dx-texteditor-input');
    await escribir(campo, numero);
    await page.keyboard.press('Enter');
    await expect(campo.first(), 'No se ingresó el número del documento')
        .toHaveValue(new RegExp(escaparRegex(numero)));
};

/** Valor en una celda o en un campo del detalle (las líneas de Documentos se pintan como campos). */
export const esperarValorVisible = async (page, valor) => {
    const buscado = String(valor);
    const enCelda = page.locator('td').filter({ hasText: buscado, visible: true });
    // "10,00" también debe encontrar "10,0000" (el detalle muestra 4 decimales)
    const enCampo = () => page.evaluate(b => Array.from(document.querySelectorAll('#panel_Documento_Detalle input'))
        .some(nodo => nodo.getClientRects().length > 0 && getComputedStyle(nodo).visibility !== 'hidden'
            && String(nodo.value).indexOf(b) === 0), buscado);
    const inicio = Date.now();
    while (!await existe(enCelda) && !await enCampo() && Date.now() - inicio < 15000) {
        await page.waitForTimeout(500);
    }
    expect(await existe(enCelda) || await enCampo(), `No se encontró el valor ${valor}`).toBeTruthy();
};

/**
 * Línea 1 del detalle de Documentos: producto y cantidad, y la graba.
 * Al confirmar el producto la app lo carga y pasa el foco a Remesa; se espera eso antes de escribir la cantidad.
 */
export const ingresarDetalle = async (page, producto, cantidad) => {
    const campoProducto = page.locator('#txtDocumento_Detalle_Producto_cursor_1');
    await escribir(campoProducto, producto);
    await page.keyboard.press('Enter');
    // Al cargar el producto el foco pasa a Remesa (Administrativo) o a Descripción (POS, sin columna Remesa)
    await expect(campoProducto.first(), `No terminó de cargar el producto ${producto}`).not.toBeFocused({ timeout: 10000 });
    await page.waitForTimeout(500);
    await escribir(page.locator('#txtDocumento_Detalle_Cantidad_cursor_1'), cantidad);
    await page.locator('#txtDocumento_Detalle_Boton_1 .dx-icon-save').first().click();
};

/** Elimina el documento abierto en Documentos y confirma el aviso. */
export const eliminarDocumento = async page => {
    await page.locator('#BtnEliminarDocumento_btn').first().click();
    await btnConfirmarDialogo(page).first().click({ timeout: 10000 });
    await page.waitForTimeout(3000);
};

/* ----------------------------------------------------------------------------
 * Cambiar Periodo (menú del usuario): lookups #TxtCambioPeriodo_Anyo y
 * #TxtCambioPeriodo_Periodo, botón #BtnGuardarCambioPeriodo.
 * --------------------------------------------------------------------------*/

/** Abre Cambiar Periodo desde el menú del usuario. */
export const abrirCambioPeriodo360 = async page => {
    const opcion = page.locator('#divpanelmaster span').filter({ hasText: /Cambiar\s+per[ií]odo/i });
    const menuUsuario = page.locator('#divpanelmaster .dropdown-toggle.erp-user-trigger');
    // Después de guardar un periodo la aplicación se recarga: el primer clic al menú del usuario puede perderse
    await expect(menuUsuario.first(), 'No cargó el encabezado').toBeVisible({ timeout: 30000 });
    for (let intento = 0; intento < 4 && !await esVisible(opcion); intento++) {
        await menuUsuario.first().click();
        await page.waitForTimeout(1000);
    }
    await opcion.first().click();
    await expect(page.locator('#TxtCambioPeriodo_Periodo').first(), 'No se abrió Cambiar Periodo').toBeVisible({ timeout: 15000 });
};

/** Periodo y año de trabajo que muestra el encabezado ("Periodo: 10 de 2026 (Abierto)"). */
export const leerPeriodoEncabezado360 = async page => {
    const encabezado = page.locator('span, div').filter({ visible: true, hasText: /^\s*Periodo:\s*\d+\s+de\s+\d{4}/ });
    await expect(encabezado.first(), 'No se ve el periodo de trabajo en el encabezado').toBeAttached({ timeout: 20000 });
    const [, periodo, anio] = /Periodo:\s*(\d+)\s+de\s+(\d{4})/.exec(await encabezado.last().innerText());
    return { periodo, anio };
};

/** Año y periodo que muestra Cambiar Periodo (texto de cada lookup). */
export const leerPeriodo360 = async page => {
    // Al abrir la pantalla los lookups tardan en llenarse: se espera a que tengan texto
    // En algunos módulos el valor está en el texto del lookup y en otros en el value del input del selectbox
    const texto = async id => {
        const campo = page.locator(`${id} .dx-lookup-field`);
        const input = page.locator(`${id} input.dx-texteditor-input`);
        for (const inicio = Date.now(); Date.now() - inicio < 10000;) {
            const valor = ((await existe(campo) ? await campo.first().innerText() : '')
                || (await existe(input) ? await input.first().inputValue() : '') || '').trim();
            if (valor) {
                return valor;
            }
            await page.waitForTimeout(500);
        }
        return '';
    };
    return {
        anio: await texto('#TxtCambioPeriodo_Anyo'),
        periodo: await texto('#TxtCambioPeriodo_Periodo')
    };
};

/** Elige en el lookup la opción cuyo texto es el valor o empieza por "valor -". */
const elegirOpcionPeriodo360 = async (page, contenedor, valor) => {
    const buscado = String(valor).split(' - ')[0].trim();
    await page.locator(`${contenedor} .dx-lookup-field`).first().click();
    const opcion = page.locator('.dx-overlay-content').filter({ visible: true }).locator('.dx-list-item')
        .filter({ hasText: new RegExp(`^\\s*${escaparRegex(buscado)}(\\s*-.*)?\\s*$`) });
    await expect(opcion.first(), `No aparece "${valor}" en ${contenedor}`).toBeAttached({ timeout: 10000 });
    await opcion.first().click();
    await page.waitForTimeout(800);
};

/** Cambia al periodo/año indicados con Cambiar Periodo abierto y guarda (acepta la confirmación). */
export const guardarPeriodo360 = async (page, periodo, anio = null) => {
    const buscado = String(periodo).split(' - ')[0].trim();
    const conAnio = anio !== null && anio !== undefined && String(anio).trim() !== '';
    const guardar = page.locator('#BtnGuardarCambioPeriodo_btn, #BtnGuardarCambioPeriodo').filter({ visible: true });
    for (let intento = 1; ; intento++) {
        // Los lookups se llenan con el periodo vigente después de abrir la pantalla y pisan lo que se elija antes
        await leerPeriodo360(page);
        await page.waitForTimeout(1500);
        if (conAnio) {
            await elegirOpcionPeriodo360(page, '#TxtCambioPeriodo_Anyo', anio);
        }
        await elegirOpcionPeriodo360(page, '#TxtCambioPeriodo_Periodo', periodo);
        await guardar.first().click();
        if (await existe(btnConfirmarDialogo(page), 8000)) {
            await btnConfirmarDialogo(page).first().click();
        }
        await page.waitForTimeout(5000);
        const actual = await leerPeriodoEncabezado360(page);
        if (actual.periodo === buscado && (!conAnio || actual.anio === String(anio).trim())) {
            return;
        }
        expect(intento, `No se pudo cambiar al periodo ${buscado}${conAnio ? ` de ${anio}` : ''} (quedó ${actual.periodo} de ${actual.anio})`)
            .toBeLessThan(3);
        await abrirCambioPeriodo360(page);
    }
};

/* ----------------------------------------------------------------------------
 * Maestros > Transacciones (grid gridTransacciones, pestañas #tabs_documento_<Pestaña>,
 * botones #BtnGuardarTransaccion / #BtnCancelarTransaccion).
 * --------------------------------------------------------------------------*/

/** Abre la transacción en edición y, si se indica, la pestaña (Documentos, Cartera, Inventario...). */
export const editarTransaccion360 = async (page, codigo, pestana = null) => {
    await abrirMaestros360(page, 'Transacciones');
    await buscarEnGrid360(page, 'gridTransacciones', codigo);
    await page.waitForTimeout(1500);
    await accionFilaGrid360(page, 'gridTransacciones', codigo, 'Editar');
    if (pestana) {
        await page.locator(`#tabs_documento_${pestana}`).first().click({ timeout: 15000 });
        await page.waitForTimeout(1500);
    }
};

/** Guarda el registro del maestro abierto (#BtnGuardar<Maestro>) y falla si el ERP muestra un error. */
export const guardarMaestro360 = async (page, maestro) => {
    await page.locator(`#BtnGuardar${maestro}_btn, #BtnGuardar${maestro}`).filter({ visible: true }).first().click();
    await page.waitForTimeout(2500);
    if (await existe(btnConfirmarDialogo(page), 3000)) {
        await btnConfirmarDialogo(page).first().click();
        await page.waitForTimeout(1500);
    }
    const error = page.locator('.erp-toast[data-type="error"], .erp-form-error__text').filter({ visible: true });
    if (await existe(error)) {
        expect(false, `No se guardó ${maestro}: ${normalizar(await error.first().innerText())}`).toBeTruthy();
    }
};

/** Cancela la edición del maestro abierto (si el botón está) y cierra la pestaña. */
export const cancelarMaestro360 = async (page, maestro) => {
    const cancelar = page.locator(`[id^="BtnCancelar${maestro}"]`).filter({ visible: true });
    if (await existe(cancelar)) {
        await cancelar.first().click();
    }
    await cerrarPestana360(page);
};

/**
 * Reportes > <reporte>, plantilla indicada, Generar; busca el texto en el buscador del grid del reporte y devuelve
 * el texto de cada celda de las filas que lo contienen (expande los grupos cerrados).
 */
export const filasReporte360 = async (page, reporte, plantilla, texto) => {
    const listaPlantillas = page.locator('[id$="_SlbListaPlantillas"]');
    const grid = page.locator('[id$="_GridReportes"]').filter({ visible: true });
    await abrirReportes360(page, reporte);
    await expect(listaPlantillas.first(), `No cargó la lista de plantillas de ${reporte}`).toBeAttached({ timeout: 20000 });
    await listaPlantillas.first().click();
    await page.locator('.dx-overlay-content').filter({ visible: true }).locator('.dx-list-item')
        .filter({ hasText: plantilla }).first().click();
    await page.waitForTimeout(1500);
    await page.locator('[id$="_BtnGenerar"]').filter({ visible: true }).first().click();
    await expect(grid.locator('tr.dx-data-row, tr.dx-group-row').first(), `El reporte ${plantilla} no trajo datos`)
        .toBeAttached({ timeout: 30000 });
    const buscar = grid.locator('.dx-datagrid-search-panel .dx-texteditor-input');
    if (await existe(buscar)) {
        await escribir(buscar, texto);
        await page.waitForTimeout(2500);
    }
    for (let i = 0; i < 5 && await existe(grid.locator('.dx-datagrid-group-closed')); i++) {
        await grid.locator('.dx-datagrid-group-closed').first().click();
        await page.waitForTimeout(800);
    }
    return page.evaluate(buscado => {
        const g = Array.from(document.querySelectorAll('[id$="_GridReportes"]')).find(n => n.getClientRects().length);
        if (!g) return [];
        return Array.from(g.querySelectorAll('tr.dx-data-row'))
            .filter(f => f.innerText.indexOf(buscado) !== -1)
            .map(f => Array.from(f.cells).map(c => c.innerText.trim()));
    }, String(texto));
};

/* Herramientas > Parámetros > Cartera: forma de cartera CxC / CxP (0 General, 1 Cuotas, 2 Grupos, 3 Tipo). */
const formasCartera = ['#TxtParametrosGenerales_CarteraFormaCxC', '#TxtParametrosGenerales_CarteraFormaCxP'];

const editarParametrosCartera360 = async page => {
    await abrirHerramientas360(page, 'Parámetros');
    // La pestaña Cartera está dentro de la pestaña Administrativo
    await page.locator('#tabs_parametros_Administrativo').filter({ visible: true }).first().click({ timeout: 20000 });
    await page.locator('#tabs_parametrosAdmin_Cartera').filter({ visible: true }).first().click({ timeout: 20000 });
    await page.locator('#BtnEditar_btn, #BtnEditar').filter({ visible: true }).first().click();
    await page.waitForTimeout(2000);
};

/** Confirma el swal si aparece; el diálogo puede cerrarse solo antes del clic. */
const confirmarSiAparece360 = async (page, espera) => {
    if (await existe(btnConfirmarDialogo(page), espera)) {
        try {
            await btnConfirmarDialogo(page).first().click({ timeout: 3000 });
        } catch (e) {
            if (await existe(btnConfirmarDialogo(page))) throw e;
        }
    }
};

const cerrarPestanaDescartando360 = async page => {
    await cerrarPestana360(page);
    await confirmarSiAparece360(page, 2000);
};

/** Devuelve [índiceCxC, índiceCxP] de la forma de cartera actual (-1 si no se pudo leer). */
export const leerFormaCartera360 = async page => {
    await editarParametrosCartera360(page);
    const indices = [];
    for (const contenedor of formasCartera) {
        const radios = page.locator(`${contenedor} .dx-radiobutton`);
        let marcado = -1;
        const total = await radios.count();
        for (let i = 0; i < total; i++) {
            const clases = (await radios.nth(i).getAttribute('class')) || '';
            if (clases.split(/\s+/).includes('dx-item-selected') || await radios.nth(i).getAttribute('aria-checked') === 'true') {
                marcado = i;
            }
        }
        indices.push(marcado);
    }
    await cerrarPestanaDescartando360(page);
    return indices;
};

/** Guarda la forma de cartera [índiceCxC, índiceCxP] y falla si el ERP muestra un error. */
export const guardarFormaCartera360 = async (page, indices) => {
    await editarParametrosCartera360(page);
    for (let i = 0; i < formasCartera.length; i++) {
        await page.locator(`${formasCartera[i]} .dx-radiobutton`).nth(indices[i]).click();
    }
    await page.locator('#BtnGuardar_btn, #BtnGuardar').filter({ visible: true }).first().click();
    await page.waitForTimeout(2500);
    const error = page.locator('.erp-toast[data-type="error"], .erp-form-error__text').filter({ visible: true });
    if (await existe(error)) {
        expect(false, `No se guardó la forma de cartera: ${normalizar(await error.first().innerText())}`).toBeTruthy();
    }
    await confirmarSiAparece360(page, 8000);
    await page.waitForTimeout(1500);
    await cerrarPestanaDescartando360(page);
};

/** Descarga en el documento abierto un solo pedido, buscado por el texto indicado. */
export const descargarUnSoloPedido = async (page, numeroPedido) => {
    // El botón se habilita después de guardar el encabezado; la lista sale en #gridPedidos_documentos (# | Pedido | Fecha)
    const grid = page.locator('#gridPedidos_documentos').filter({ visible: true });
    await page.locator('#Documento_Descargar_Pedido .dx-icon-spindown').first().click();
    await page.locator('.dx-overlay-content .dx-list-item').filter({ visible: true, hasText: 'Cargar un solo Pedido' }).first().click();
    await expect(grid.first(), 'No abrió la lista de pedidos para cargar').toBeAttached({ timeout: 15000 });
    const buscar = grid.locator('.dx-datagrid-search-panel .dx-texteditor-input');
    if (await existe(buscar)) {
        await escribir(buscar, numeroPedido);
        await page.waitForTimeout(1500);
    }
    const celda = grid.locator('tr.dx-data-row td').filter({ hasText: textoExacto(numeroPedido) });
    const fila = grid.locator('tr.dx-data-row').filter({ has: page.locator('td').filter({ hasText: textoExacto(numeroPedido) }) });
    // Clic en la celda no selecciona la fila: se marca su casilla
    await expect(celda.first(), `El pedido ${numeroPedido} no aparece en la lista de pedidos`).toBeAttached({ timeout: 10000 });
    await fila.first().locator('.dx-select-checkbox').first().click();
    await expect(fila.first(), `No quedó seleccionado el pedido ${numeroPedido}`).toHaveAttribute('aria-selected', 'true');
    await page.locator('#btnCargarPedidos_documentos_btn').filter({ visible: true }).first().click();
    await expect(grid, 'No se cerró la lista de pedidos después de cargar').toHaveCount(0, { timeout: 15000 });
    await page.waitForTimeout(3000);
};
