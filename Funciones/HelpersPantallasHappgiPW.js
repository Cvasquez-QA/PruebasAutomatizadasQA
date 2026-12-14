import {
    expect,
    abrirMenuHappgi,
    cerrarPestana,
    existe
} from './HelpersHappgiPW.js';

/**
 * Pantallas de Happgi Plus (test.happgi.com, menú clásico #MenuPrincipal con pestañas iframe), revisadas en vivo el
 * 14-dic-2026 en la empresa 8902. Pruebas de humo: abren la opción del menú, validan que cargue la pantalla y sus
 * controles principales y que no salga error. No ejecutan procesos, no envían nada a la DIAN ni generan archivos.
 * Las funciones reciben el `page` de HelpersHappgiPW.js (el que entra al iframe de la pestaña).
 */

/** Textos de los avisos del ERP que indican un error del servidor. */
export const PATRON_ERROR_HAPPGI = /error|exception|excepci[oó]n|no encontrado|not found|HttpError/i;

const visibles = (page, selector) => page.locator(selector).filter({ visible: true });

/** Falla si quedó a la vista un aviso de error del ERP (SweetAlert de error, toast de error o modal de validaciones). */
export async function sinErrorHappgi(page, contexto) {
    const error = page.locator('.swal2-icon-error, .dx-toast-error, .dx-error-row, #ModalValidaciones.show').filter({ visible: true });
    // Algunos errores del servidor salen como aviso "Notificación" con ícono de advertencia (p. ej. Plan de Cuentas)
    const avisoError = page.locator('.swal2-popup').filter({ visible: true }).filter({ hasText: PATRON_ERROR_HAPPGI });
    if (await existe(error, 1500) || await existe(avisoError)) {
        const popup = page.locator('.swal2-popup, .dx-toast-error, .dx-error-row, #ModalValidaciones').filter({ visible: true }).first();
        const texto = await popup.innerText().catch(() => '');
        expect(false, `${contexto}: ${texto.replace(/\s+/g, ' ').trim()}`).toBeTruthy();
    }
}

/** Espera a que desaparezca el reloj de carga de la pestaña (#divImgLoading). */
export async function esperarCargaHappgi(page, timeout = 60000) {
    const cargando = visibles(page, '#divImgLoading');
    await expect.poll(async () => cargando.count(), { message: 'La pantalla no terminó de cargar', timeout }).toBe(0);
}

/**
 * p = { modulo, opcion, elementos: ['#Id', ...], texto?: 'texto que debe verse', despues?: async page => {} }
 * Abre la pantalla, valida que cada elemento esté visible (y el texto, si se da), revisa errores y la cierra.
 */
export async function validarPantallaHappgi(page, p) {
    await abrirMenuHappgi(page, p.modulo, p.opcion);
    for (const selector of p.elementos) {
        await expect(visibles(page, selector).first(), `${p.modulo} > ${p.opcion}: no apareció ${selector}`)
            .toBeVisible({ timeout: 30000 });
    }
    if (p.texto) {
        await expect(page.locator('body').first(), `${p.modulo} > ${p.opcion}: no se ve "${p.texto}"`)
            .toContainText(p.texto, { timeout: 15000 });
    }
    if (p.despues) {
        await p.despues(page);
    }
    await sinErrorHappgi(page, `${p.modulo} > ${p.opcion}`);
    await cerrarPestana(page);
    await page.waitForTimeout(1000);
}

/** Elige un ítem del lookup abierto (overlay visible) por su texto exacto. */
async function elegirItemLookup(page, texto, contexto) {
    const item = visibles(page, '.dx-overlay-content .dx-list-item')
        .filter({ hasText: new RegExp(`^\\s*${String(texto).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?:\\s*🔒)?\\s*$`) });
    await expect(item.first(), `${contexto}: no existe "${texto}"`).toBeVisible({ timeout: 45000 });
    await item.first().click();
    await page.waitForTimeout(1500);
}

/**
 * Reportes > <opcion>: genera cada plantilla y valida que el grid responda (filas o "Sin datos") sin error.
 * Si la empresa no tiene plantillas para esa opción (plantillas = []) solo valida que cargue la pantalla.
 * conDatos: plantillas que deben traer filas en 8902.
 */
export async function generarReportesHappgi(page, opcion, plantillas, conDatos = []) {
    await abrirMenuHappgi(page, 'Reportes', opcion);
    const lista = page.locator('[id$="_Lista_Plantillas"] .dx-lookup-field');
    const generar = page.locator('[id$="_BtnGenerar"]');
    await expect(lista.first(), `Reportes > ${opcion}: no cargó la lista de plantillas`).toBeVisible({ timeout: 30000 });
    await expect(generar.first(), `Reportes > ${opcion}: no apareció Generar`).toBeVisible({ timeout: 10000 });
    for (const plantilla of plantillas) {
        await lista.first().click();
        await elegirItemLookup(page, plantilla, `Reportes > ${opcion}`);
        await generar.first().click();
        await page.waitForTimeout(3000);
        await esperarCargaHappgi(page, 120000);
        const grid = page.locator('[id$="_GridReportes"]');
        const filas = grid.locator('tr.dx-data-row, tr.dx-group-row');
        if (conDatos.includes(plantilla)) {
            await expect(filas.first(), `Reportes > ${opcion} > ${plantilla} no trajo filas`).toBeAttached({ timeout: 60000 });
        } else {
            await expect.poll(async () => (await filas.count()) > 0 || await existe(grid.locator('.dx-datagrid-nodata').filter({ visible: true })),
                { message: `Reportes > ${opcion} > ${plantilla} no respondió`, timeout: 60000 }).toBeTruthy();
        }
        await sinErrorHappgi(page, `Reportes > ${opcion} > ${plantilla}`);
    }
    await cerrarPestana(page);
    await page.waitForTimeout(1000);
}

/**
 * Informes > <opcion> (diseñador de informes). sufijo es el del id de sus controles: Documentos -> IDocumentos.
 * Valida lista de informes, plantillas, título, Generar y el diseñador de campos. No guarda ni borra plantillas.
 */
export async function validarInformeHappgi(page, opcion, sufijo) {
    await validarPantallaHappgi(page, {
        modulo: 'Informes',
        opcion,
        elementos: [
            `#Lista_Informes_${sufijo}`,
            `#Lista_Plantillas_${sufijo}`,
            `#txtInformeTitulo_${sufijo}`,
            `#RBFechas_${sufijo}`,
            `#BtnGenerar_${sufijo}`,
            `#Informes_${sufijo}`
        ]
    });
}

/**
 * Herramientas > Parámetros > pestaña <clave> (tabs_parametros_<clave>). Revisado en vivo el 14-dic-2026: los ids
 * de los controles son los mismos de Hgi360 (InventarioParametros360), pero aquí son id y no data-testid.
 * Valida que existan los controles, recorre las subpestañas, pasa a modo Editar y cierra sin guardar
 * (al cerrar la pestaña no queda ningún cambio; no se pide confirmación).
 * p = { clave, ids: ['TxtPrm_...'], subpestanas?: ['tabs_parametrosAdmin_Inventarios', ...], grid?: 'gridX' }
 */
export async function validarPestanaParametrosHappgi(page, p) {
    await abrirMenuHappgi(page, 'Herramientas', 'Parámetros');
    const pestana = page.locator(`#tabs_parametros_${p.clave}`);
    await expect(pestana.first(), `Parámetros: no existe la pestaña ${p.clave}`).toBeVisible({ timeout: 30000 });
    await pestana.first().click();
    await page.waitForTimeout(1000);
    await expect(page.locator(`#tabs_parametros_content_${p.clave}`).first(), `Parámetros: no abrió ${p.clave}`)
        .toBeVisible({ timeout: 15000 });
    for (const id of p.ids || []) {
        await expect(page.locator(`[id="${id}"]`).first(), `Parámetros ${p.clave}: no existe ${id}`).toBeAttached();
    }
    for (const sub of p.subpestanas || []) {
        await page.locator(`#${sub}`).first().click();
        await page.waitForTimeout(800);
        await sinErrorHappgi(page, `Parámetros ${p.clave} > ${sub}`);
    }
    if (p.grid) {
        await expect(page.locator(`#${p.grid}`).first(), `Parámetros ${p.clave}: no apareció ${p.grid}`).toBeVisible({ timeout: 15000 });
    }
    await page.locator('#BtnEditar').first().click();
    await expect(page.locator('#BtnGuardar').first(), 'Parámetros: no pasó a modo Editar').toBeVisible({ timeout: 10000 });
    await sinErrorHappgi(page, `Parámetros ${p.clave}`);
    await cerrarPestana(page);
    await page.waitForTimeout(1000);
}
