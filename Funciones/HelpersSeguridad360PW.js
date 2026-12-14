import { expect } from '@playwright/test';
import { escribir, existe, popupEdicion360 } from './HelpersHgi360PW.js';
import { abrirOpcionContable360 } from './HelpersMaestrosContable360PW.js';

/**
 * Herramientas > Perfiles / Permisos x Perfil / Usuarios x Perfil / Permisos x Usuario del Administrativo 360
 * (test.hgi360.com, AutAdmin, empresa 8902). Revisado en vivo el 14-dic-2026:
 * - Los lookups (#PermisosPerfil_Perfil, #txtUsuariosPerfil_Perfil, #UsuariosPermisos_Usuario) muestran 20 registros
 *   por página: hay que escribir en su buscador para encontrar el registro.
 * - Los permisos son casillas <Accion>_<idOpcion> en Permisos x Usuario (Consultar_23101) y <Accion>_Perfil_<idOpcion>
 *   en Permisos x Perfil. Opciones: 23 Administración, 23101 Maestros, 23102 Movimientos, 231023 Facturación
 *   Electrónica, 23103 Procesos, 23105 Herramientas, 23106 Utilitarios, 23500 Reportes, 23900 IA (ya no existe 23104).
 * - Guardar no pide "Aceptar": sale el aviso "... almacenados correctamente".
 * - Usuarios x Perfil y las transacciones de Permisos x Usuario se editan en un popup ("Edit form").
 */

export const PERFIL_QA = { codigo: '0002', descripcion: 'PerfilQAPermisos', texto: '0002 - PerfilQAPermisos' };

export const toast360 = (page, texto) => page.locator('.erp-toast').filter({ hasText: texto, visible: true });

/** Lista desplegada de un lookup (no el popup de edición). */
const listaAbierta = page => page.locator('.dx-overlay-content:not([aria-label="Edit form"])').filter({ visible: true }).last();

/** Abre el lookup (selector del contenedor o locator), escribe el filtro en su buscador y elige la opción. */
export async function elegirLookupBuscando360(page, lookup, filtro, texto = filtro) {
    const contenedor = typeof lookup === 'string' ? page.locator(lookup) : lookup;
    // En los popups el id va en el propio .dx-lookup-field (p. ej. [id$="_StrValor"]); fuera de ellos, en el contenedor.
    const interno = contenedor.locator('.dx-lookup-field').filter({ visible: true });
    await (await existe(interno, 1000) ? interno : contenedor).first().click();
    const buscador = listaAbierta(page).locator('input.dx-texteditor-input');
    await expect(buscador.first(), 'No se abrió la lista del lookup').toBeVisible({ timeout: 10000 });
    await escribir(buscador.first(), filtro);
    const item = listaAbierta(page).locator('.dx-list-item').filter({ hasText: texto });
    await expect(item.first(), `No apareció "${texto}" en la lista`).toBeVisible({ timeout: 15000 });
    await item.first().click();
    await page.waitForTimeout(2000);
}

/** Crea el perfil PERFIL_QA en Herramientas > Perfiles si no existe (lo usan Permisos x Perfil y Usuarios x Perfil). */
export async function asegurarPerfilQA360(page) {
    await abrirOpcionContable360(page, 'Herramientas', 'Perfiles');
    await expect(page.locator('#BtnNuevoPerfiles').first(), 'No cargó la lista de Perfiles').toBeVisible({ timeout: 20000 });
    await escribir(page.locator('#PnlGridPerfiles .dx-datagrid-search-panel input').filter({ visible: true }).first(), PERFIL_QA.codigo);
    await page.waitForTimeout(2000);
    const fila = page.locator('#PnlGridPerfiles tr.dx-data-row').filter({ hasText: PERFIL_QA.codigo, visible: true });
    if (!await existe(fila, 2000)) {
        await page.locator('#BtnNuevoPerfiles').first().click();
        await escribir(page.locator('#txtIdPerfiles input').first(), PERFIL_QA.codigo);
        await escribir(page.locator('#txtDescripcionPerfil input').first(), PERFIL_QA.descripcion);
        await page.locator('#BtnGuardarPerfiles_btn').first().click();
        const aviso = page.locator('.swal2-popup').filter({ hasText: /Registro guardado/i, visible: true });
        await expect(aviso.first(), 'No se guardó el perfil de prueba').toBeVisible({ timeout: 10000 });
        await aviso.locator('button.swal2-cancel').first().click(); // "¿Deseas llenar la información adicional?" -> No
    }
    await page.locator('#TabsMenu .dx-icon.dx-icon-close.erp-tab-close').first().click();
    await page.waitForTimeout(1000);
}

const casilla = (page, id) => page.locator(`#${id} .dx-checkbox`).first();

/** Estado (true/false) de cada casilla de permisos. */
export async function leerPermisos360(page, ids) {
    const estados = [];
    for (const id of ids) {
        await expect(casilla(page, id), `No está la casilla de permiso #${id}`).toBeAttached({ timeout: 15000 });
        estados.push((await casilla(page, id).getAttribute('aria-checked')) === 'true');
    }
    return estados;
}

/** Cambia cada casilla y devuelve el estado que debe quedar guardado. */
export async function alternarPermisos360(page, ids) {
    const antes = await leerPermisos360(page, ids);
    for (const id of ids) {
        await casilla(page, id).locator('.dx-checkbox-icon').click();
        await page.waitForTimeout(300);
    }
    // Marcar una opción padre también cambia sus hijas, así que se lee el resultado real después de todos los clics.
    const despues = await leerPermisos360(page, ids);
    expect(despues.some((valor, i) => valor !== antes[i]), 'Los clics no cambiaron ninguna casilla de permisos').toBeTruthy();
    return despues;
}

/** Expande la primera rama recogida del árbol de permisos (Administración). */
export async function expandirArbolPermisos360(page, arbol) {
    const recogida = page.locator(`${arbol} .dx-treelist-collapsed`).filter({ visible: true });
    await expect(recogida.first(), `No cargó el árbol ${arbol}`).toBeVisible({ timeout: 20000 });
    await recogida.first().click();
    await page.waitForTimeout(2000);
}

/** Popup de edición de un grid: casilla por su campo (id termina en _<campo>). */
export const casillaPopup360 = (page, campo) => popupEdicion360(page).locator(`[id$="_${campo}"]`).first();

export async function marcarCasillaPopup360(page, campo, valor) {
    const c = casillaPopup360(page, campo);
    await expect(c, `No está la casilla ${campo} en el popup`).toBeVisible({ timeout: 10000 });
    if (((await c.getAttribute('aria-checked')) === 'true') !== valor) {
        await c.locator('.dx-checkbox-icon').click();
    }
    await expect(c).toHaveAttribute('aria-checked', String(valor));
}

/** Guardar del popup de edición y espera el aviso del ERP. */
export async function guardarPopupSeguridad360(page, mensaje) {
    await popupEdicion360(page).locator('.dx-button[aria-label="Guardar"]').first().click();
    await expect(toast360(page, mensaje).first(), `No salió "${mensaje}"`).toBeVisible({ timeout: 15000 });
    await expect(popupEdicion360(page), 'El popup de edición no se cerró').toHaveCount(0, { timeout: 10000 });
}

/** Eliminar de la fila (aria-label) con la confirmación .swal2-confirm. */
export async function eliminarFilaSeguridad360(page, fila, mensaje) {
    await fila.locator('[aria-label="Eliminar"]').first().click();
    const confirmar = page.locator('.swal2-popup button.swal2-confirm').filter({ visible: true });
    await expect(confirmar.first(), 'No pidió confirmación para eliminar').toBeVisible({ timeout: 10000 });
    await confirmar.first().click();
    await expect(toast360(page, mensaje).first(), `No salió "${mensaje}"`).toBeVisible({ timeout: 15000 });
}
