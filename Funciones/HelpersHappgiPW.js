import path from 'path';
import { test as base, expect } from '@playwright/test';

/**
 * Helpers Playwright para Happgi Plus (test.happgi.com, versión clásica).
 * Equivalen a Funciones/HelpersHappgi.js (TestCafe) y reciben `page` en lugar de `t`.
 *
 * Diferencia con Hgi360 Enterprise (HelpersHgi360PW.js): en Happgi el menú es #MenuPrincipal y cada opción
 * abre una pestaña con un iframe (iframe_tab_N). TestCafe entraba al iframe con switchToIframe; aquí las
 * pruebas importan `test` de este archivo, cuyo `page` dirige page.locator(...) al iframe de la pestaña
 * abierta (después de abrirMenuHappgi / entrarIframe) y vuelve a la ventana principal con salirIframe,
 * cerrarPestana o cerrarSesion. page.keyboard, page.goto, page.waitForTimeout siguen siendo los de la página.
 */

/* --------------------------- page con iframe --------------------------- */

const METODOS_DE_PANTALLA = new Set(['locator', 'getByText', 'getByRole', 'getByLabel', 'getByPlaceholder',
    'getByTitle', 'getByTestId', 'getByAltText', 'frameLocator']);

export const test = base.extend({
    page: async ({ page }, use) => {
        const estado = { frame: null };
        const proxy = new Proxy(page, {
            get(objetivo, prop) {
                if (prop === '__real') return objetivo;
                if (prop === '__estado') return estado;
                if (estado.frame && METODOS_DE_PANTALLA.has(prop)) {
                    return (...args) => estado.frame[prop](...args);
                }
                const valor = Reflect.get(objetivo, prop, objetivo);
                return typeof valor === 'function' ? valor.bind(objetivo) : valor;
            }
        });
        await use(proxy);
    }
});

export { expect };

/** Página real (ventana principal) aunque se esté dentro de un iframe. */
const principal = page => page.__real || page;

/** Iframes de las pestañas abiertas (siempre en la ventana principal). */
export const iframeTab = page => principal(page).locator('iframe[id^="iframe_tab_"]');

/** Entra al iframe indicado (Locator de la ventana principal). Equivale a t.switchToIframe. */
export const entrarIframe = async (page, iframe) => {
    // Si el selector encuentra varios iframes se toma el último visible (la pestaña activa), como la pestaña recién abierta
    await iframe.first().waitFor({ state: 'attached', timeout: 15000 });
    const visibles = iframe.filter({ visible: true });
    const destino = await visibles.count() ? visibles.last() : iframe.last();
    const id = await destino.getAttribute('id');
    expect(id, 'El iframe de la pestaña no tiene id').toBeTruthy();
    if (page.__estado) {
        page.__estado.frame = principal(page).locator(`iframe[id="${id}"]`).contentFrame();
    }
};

/** Vuelve a la ventana principal. Equivale a t.switchToMainWindow. */
export const salirIframe = async page => {
    if (page.__estado) {
        page.__estado.frame = null;
    }
};

/* ----------------------------- utilidades ----------------------------- */

export const escaparRegex = texto => String(texto).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/**
 * RegExp para comparar el texto completo de un elemento (withExactText de TestCafe).
 * Tolera el candado " 🔒" que Happgi agrega al final de las plantillas de sistema (visto en 8901 el 14-dic-2026).
 */
export const textoExacto = texto => new RegExp(`^\\s*${escaparRegex(texto)}(?:\\s*🔒)?\\s*$`);

const textoExactoSinMayusculas = texto =>
    new RegExp(`^\\s*${escaparRegex(String(texto).replace(/\s+/g, ' ').trim()).replace(/ /g, '\\s+')}\\s*$`, 'i');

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
 * Escribe en un campo (typeText). Por defecto reemplaza el contenido;
 * con { reemplazar: false } agrega el texto al final, como typeText sin replace.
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

/** Ruta absoluta de un archivo relativo al archivo de prueba en ejecución (setFilesToUpload). */
export const rutaArchivo = relativa => path.resolve(path.dirname(test.info().file), relativa);

/* ------------------------------ constantes ----------------------------- */

export const TX_DOCUMENTO = '01fe';
export const TX_DOCUMENTO_TEXTO = '01FE - PRUEBA FACTURA DE VENTA ELECTRÓNICA QA';
export const TERCERO = '1000099598';
export const TERCERO_TEXTO = '1000099598 - Vasquez Suarez Camilo';
export const PRODUCTO = '010203';

/* ------------------------------ selectores ----------------------------- */

export const filtrarPorInput = page => page.locator('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input');
export const filtrarPorInputModal = page => page.locator('[data-bind="dxControlsDescendantBindings: true"]').nth(1).locator('.dx-texteditor-input');
export const campoDocumento = page => page.locator('#txtDocumento .dx-texteditor-input');

export const filtrarPor = async (page, texto) => {
    await escribir(filtrarPorInput(page), texto, { reemplazar: false });
};

export const filtrarPorEnModal = async (page, texto) => {
    await escribir(filtrarPorInputModal(page), texto, { reemplazar: false });
};

/** Selector de opción en lookup/dropdown visible */
export const selectorOpcion = (page, texto) => page.locator('.dx-overlay-content')
    .filter({ visible: true })
    .locator('.dx-item-content')
    .filter({ hasText: texto });

/** Click en la opción del lookup/dropdown visible */
export const seleccionarOpcion = async (page, texto) => {
    await selectorOpcion(page, texto).first().click();
};

/* -------------------------------- grids -------------------------------- */

/** Elimina el registro visible del grid (botón delete + Aceptar). gridId ej: '#gridClases' o 'gridClases' */
export const eliminarRegistroDesdeGrid = async (page, gridId) => {
    const grid = gridId.startsWith('#') ? gridId : `#${gridId}`;
    const btnEliminar = page.locator(`${grid} [class^="dx-button-mode-contained dx-link dx-link-delete dx"]`);
    const btnEliminarGestion = page.locator('[class^="dx-button-mode-contained dx-eliminar-gestion dx-li"]');

    if (await esVisible(btnEliminar)) {
        await btnEliminar.first().click();
    } else {
        await btnEliminarGestion.first().click();
    }
    await page.locator('button').filter({ hasText: 'Aceptar' }).first().click();
};

/** Filtra el grid y elimina el registro si ya existe. gridId ej: 'gridCalendario' o '#gridCalendario' */
export const eliminarRegistroSiExiste = async (page, gridId, codigo, filtroNth = 0) => {
    const grid = gridId.startsWith('#') ? gridId : `#${gridId}`;
    const filtro = page.locator(`${grid} .dx-texteditor-input`).nth(filtroNth);

    await escribir(filtro, codigo);
    await page.waitForTimeout(2000);

    if (await esVisible(page.locator(`${grid} td`).filter({ hasText: codigo }))) {
        await eliminarRegistroDesdeGrid(page, grid);
        await page.waitForTimeout(2000);
    }
};

/* --------------------------- radios y checks --------------------------- */

export const marcarRadioSiNoEsta = async (page, contenedor, indice = 0) => {
    const radio = page.locator(contenedor).locator('.dx-radiobutton').nth(indice);
    if (await radio.getAttribute('aria-checked') !== 'true') {
        await radio.locator('.dx-radiobutton-icon').click();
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

/* -------------------------------- menú --------------------------------- */
/*
 * Menú principal de Happgi (versión clásica), igual que en HelpersHappgi.js:
 *  - Cada módulo es un <a class="navbar-nav-link dropdown-toggle"> dentro de #MenuPrincipal > li.
 *  - Las opciones son <a class="dropdown-item" id="link_N"> agrupadas en niveles; muchas quedan ocultas
 *    hasta pasar por su grupo. El mismo texto se repite en otros módulos, por eso se busca dentro del módulo.
 */

/** <a> del módulo en el menú principal; acepta singular/plural (p. ej. "Movimiento" / "Movimientos"). */
const moduloMenuHappgi = async (page, modulo) => {
    const raiz = principal(page);
    const toggles = raiz.locator('#MenuPrincipal a.dropdown-toggle, #MenuPrincipal a.navbar-nav-link');
    await expect(toggles.first(), 'No cargó el menú principal').toBeAttached({ timeout: 30000 });
    const variantes = [modulo, modulo.endsWith('s') ? modulo.slice(0, -1) : `${modulo}s`];
    for (const v of variantes) {
        const exacto = toggles.filter({ hasText: textoExactoSinMayusculas(v) });
        if (await existe(exacto)) {
            return exacto.first();
        }
    }
    expect(false, `No existe el módulo "${modulo}" en el menú principal`).toBeTruthy();
    return null;
};

/** Abre el módulo y la opción del menú y entra al iframe de la pestaña que se abre. */
export const abrirMenuHappgi = async (page, modulo, opcion, espera = 1500) => {
    await salirIframe(page);
    const raiz = principal(page);
    const toggle = await moduloMenuHappgi(page, modulo);
    await toggle.click();
    await raiz.waitForTimeout(800);

    const enlaces = toggle.locator('xpath=ancestor::li[1]').locator('a.dropdown-item');
    let destino = enlaces.filter({ hasText: textoExactoSinMayusculas(opcion) });
    if (!await existe(destino)) {
        destino = enlaces.filter({ hasText: new RegExp(escaparRegex(String(opcion).trim()).replace(/ /g, '\\s+'), 'i') });
    }
    await expect(destino.first(), `No se encontró "${opcion}" en el menú ${modulo}`).toBeAttached({ timeout: 10000 });

    const pestanas = iframeTab(page);
    const pestanasAntes = await pestanas.count();
    const visible = destino.filter({ visible: true });
    if (await existe(visible, 2000)) {
        await visible.first().click();
    } else {
        // Opción dentro de un nivel recogido: se activa su enlace directamente (ejecuta el mismo onclick)
        await destino.first().evaluate(enlace => enlace.click());
    }
    // Las opciones de Procesos no abren pestaña (abren un aviso en la ventana principal):
    // solo se entra al iframe si se abrió una pestaña nueva.
    for (const inicio = Date.now(); Date.now() - inicio < 15000 && await pestanas.count() <= pestanasAntes;) {
        await raiz.waitForTimeout(500);
    }
    await raiz.waitForTimeout(espera);
    if (await pestanas.count() <= pestanasAntes) {
        return;
    }
    // La pestaña activa es la visible; si hay varias abiertas se toma la última
    const visibles = pestanas.filter({ visible: true });
    await entrarIframe(page, await existe(visibles) ? visibles.last() : pestanas.last());
    await raiz.waitForTimeout(1500);
};

export const abrirMaestros = async (page, nombreMaestro) => abrirMenuHappgi(page, 'Maestros', nombreMaestro);
export const abrirHerramientas = async (page, nombreHerramienta) => abrirMenuHappgi(page, 'Herramientas', nombreHerramienta);
export const abrirMovimiento = async (page, nombreMovimiento) => abrirMenuHappgi(page, 'Movimientos', nombreMovimiento);
export const abrirMovimientoPos = async (page, nombreMovimiento) => abrirMenuHappgi(page, 'Movimiento', nombreMovimiento, 10000);
export const abrirUtilitarios = async (page, nombreUtilitario) => abrirMenuHappgi(page, 'Utilitarios', nombreUtilitario, 10000);
export const abrirProcesos = async (page, nombreProceso) => abrirMenuHappgi(page, 'Procesos', nombreProceso);
export const abrirReportes = async (page, nombreReporte) => abrirMenuHappgi(page, 'Reportes', nombreReporte);
export const abrirNominaE = async (page, nombreOpcion) => abrirMenuHappgi(page, 'NominaE', nombreOpcion);

/* ----------------------------- documentos ------------------------------ */

export const abrirTransaccion = async (page, texto) => {
    await page.locator('#Documento_Transaccion .dx-lookup-field').first().click();
    await filtrarPor(page, texto);
    await seleccionarOpcion(page, texto);
};

export const buscarConsecutivoDoc = async (page, numero) => {
    await escribir(campoDocumento(page), numero, { reemplazar: false });
    await page.keyboard.press('Enter');
    await expect(campoDocumento(page).first(), 'No se ingresó el número del documento').toHaveValue(new RegExp(escaparRegex(numero)));
};

export const esperarValorVisible = async (page, valor) => {
    await expect(page.locator('td').filter({ hasText: String(valor) }).first(), 'No se encontro el valor esperado').toBeVisible();
};

export const ingresarDetalle = async (page, producto, cantidad) => {
    await escribir(page.locator('#txtDocumento_Detalle_Producto_cursor_1'), producto, { reemplazar: false });
    await escribir(page.locator('#txtDocumento_Detalle_Cantidad_cursor_1'), cantidad);
    await page.locator('#txtDocumento_Detalle_Boton_1 .dx-icon.dx-icon-check').first().click();
};

/** Convierte montos tipo "$ 1.234,0000" o "1.234,56" a entero sin decimales ni símbolo de moneda */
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

export const eliminarDocumento = async page => {
    await page.locator('#BtnEliminarDocumento span').filter({ hasText: 'Eliminar' }).first().click();
    await page.locator('button').filter({ hasText: 'Aceptar' }).first().click();
    await page.waitForTimeout(3000);
};

export const descargarUnSoloPedido = async (page, texto) => {
    await page.locator('#Documento_Descargar_Pedido .dx-icon.dx-icon-spindown.dx-icon-right').first().click();
    await page.locator('.opcion-descarga-pedido span').filter({ hasText: 'Cargar un solo Pedido' }).first().click();
    await filtrarPor(page, texto);
    await page.keyboard.press('Enter');
    await page.locator('[data-bind="dxControlsDescendantBindings: true"] .dx-checkbox-icon').nth(1).click();
    await page.locator('#btnCargarPedidos_documentos span').filter({ hasText: 'Cargar' }).first().click();
    await page.waitForTimeout(6000);
};

/** Crea un documento de venta (TX_DOCUMENTO) y devuelve { valorDocumento, numeroDocumento }. */
export const crearDocumento = async page => {
    await abrirMovimiento(page, 'DOCUMENTOS');
    await page.locator('#ListagridDocumentos .dx-icon.dx-icon-add').first().click();
    await page.locator('#Documento_Transaccion .dx-lookup-field').first().click();
    await seleccionarOpcion(page, TX_DOCUMENTO);
    await page.locator('#Documento_Tercero .dx-lookup-field').first().click();
    await filtrarPor(page, TERCERO);
    await page.waitForTimeout(2000);
    await seleccionarOpcion(page, TERCERO_TEXTO);
    await escribir(page.locator('#txtDocumento_Detalle_Producto_cursor_1'), PRODUCTO, { reemplazar: false });
    await page.keyboard.press('Enter');
    await escribir(page.locator('#txtDocumento_Detalle_Cantidad_cursor_1'), '1');
    await escribir(page.locator('#txtDocumento_Detalle_ValorUnitario_cursor_1'), '1000');
    await page.locator('#txtDocumento_Detalle_Boton_1 .dx-icon.dx-icon-check').first().click();
    await page.waitForTimeout(4000);

    const valorDocumento = await parseValorNumerico(page, '#txtDocumento_Total .dx-texteditor-input');

    await page.locator('#BtnGuardarDocumento .dx-icon.dx-icon-save').first().click();
    await page.waitForTimeout(7000);

    const numeroDocumento = await campoDocumento(page).first().inputValue();

    await cerrarPestana(page);

    return { valorDocumento, numeroDocumento };
};

/* ------------------------------- sesión -------------------------------- */

export const cerrarPestana = async page => {
    await salirIframe(page);
    await principal(page).locator('#TabsMenu .dx-icon.dx-icon-close').first().click();
};

export const ingresarAplicacion = async (page, config) => {
    const raiz = principal(page);
    await salirIframe(page);
    const empresa = raiz.locator('#TxtEmpresaIdentificacion .dx-texteditor-input');
    // Tras un fallo de la prueba anterior la página a veces no termina de cargar: se recarga una vez
    for (let recarga = 0; recarga < 2 && !await existe(empresa, 20000); recarga++) {
        if (config.pagina) {
            await raiz.goto(config.pagina);
        } else {
            await raiz.reload();
        }
    }
    await expect(empresa.first(), 'No apareció el campo Empresa en el login').toBeAttached({ timeout: 30000 });
    await escribir(empresa, String(config.empresa), { reemplazar: false });
    await raiz.waitForTimeout(2000);
    await escribir(raiz.locator('#TxtUsuarioCodigo .dx-texteditor-input'), String(config.usuario), { reemplazar: false });
    await raiz.waitForTimeout(2000);
    await escribir(raiz.locator('#TxtUsuarioClave .dx-texteditor-input'), String(config.clave), { reemplazar: false });
    await raiz.waitForTimeout(2000);
    await raiz.locator('#buttonAutenticar div').filter({ hasText: 'Ingresar' }).first().click();
    await raiz.waitForTimeout(3000);
};

/** mi.happgi.com: mismo formulario de ingreso. */
export const ingresarAplicacionMiHappgi = ingresarAplicacion;

export const cerrarSesion = async page => {
    await salirIframe(page);
    const raiz = principal(page);
    await raiz.locator('#LblUsuarioNombre').first().click();
    await raiz.locator('#divpanelmaster').nth(1).locator('a').filter({ hasText: 'Cerrar' }).first().click();
};

/** Locator a partir de un selector CSS (string) o de un Locator ya armado. */
export const localizar = (page, selector) => (typeof selector === 'string' ? page.locator(selector) : selector);
