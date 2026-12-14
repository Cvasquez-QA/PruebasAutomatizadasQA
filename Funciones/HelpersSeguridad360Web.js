import { Selector } from 'testcafe';
import { popupEdicion360 } from './HelpersHgi360Web.js';
import { abrirOpcionContable360 } from './HelpersMaestrosContable360Web.js';

/**
 * TestCafe: Herramientas > Perfiles / Permisos x Perfil / Usuarios x Perfil / Permisos x Usuario del Administrativo 360
 * (test.hgi360.com, AutAdmin, empresa 8902). Revisado en vivo el 14-dic-2026. Mismo comportamiento que
 * Funciones/HelpersSeguridad360PW.js (ver la explicación allí).
 */

export const PERFIL_QA = { codigo: '0002', descripcion: 'PerfilQAPermisos', texto: '0002 - PerfilQAPermisos' };

export const toast360 = texto => Selector('.erp-toast').filterVisible().withText(texto);

const listaAbierta = () => Selector('.dx-overlay-content:not([aria-label="Edit form"])').filterVisible().nth(-1);

/** Abre el lookup (selector del contenedor o Selector), escribe el filtro en su buscador y elige la opción. */
export async function elegirLookupBuscando360(t, lookup, filtro, texto = filtro) {
    const contenedor = typeof lookup === 'string' ? Selector(lookup) : lookup;
    // En los popups el id va en el propio .dx-lookup-field (p. ej. [id$="_StrValor"]); fuera de ellos, en el contenedor.
    const interno = contenedor.find('.dx-lookup-field').filterVisible();
    await t.click(await interno.with({ timeout: 1000 }).exists ? interno : contenedor.filterVisible());
    const buscador = listaAbierta().find('input.dx-texteditor-input');
    await t
        .expect(buscador.with({ timeout: 10000 }).visible).ok('No se abrió la lista del lookup')
        .typeText(buscador, String(filtro), { replace: true });
    const item = listaAbierta().find('.dx-list-item').withText(texto);
    await t
        .expect(item.with({ timeout: 15000 }).visible).ok(`No apareció "${texto}" en la lista`)
        .click(item)
        .wait(2000);
}

/** Crea el perfil PERFIL_QA en Herramientas > Perfiles si no existe (lo usan Permisos x Perfil y Usuarios x Perfil). */
export async function asegurarPerfilQA360(t) {
    await abrirOpcionContable360(t, 'Herramientas', 'Perfiles');
    await t
        .expect(Selector('#BtnNuevoPerfiles').with({ timeout: 20000 }).visible).ok('No cargó la lista de Perfiles')
        .typeText(Selector('#PnlGridPerfiles .dx-datagrid-search-panel input').filterVisible(), PERFIL_QA.codigo, { replace: true })
        .wait(2000);
    const fila = Selector('#PnlGridPerfiles tr.dx-data-row').filterVisible().withText(PERFIL_QA.codigo);
    if (!await fila.with({ timeout: 2000 }).exists) {
        await t
            .click('#BtnNuevoPerfiles')
            .typeText('#txtIdPerfiles input', PERFIL_QA.codigo, { replace: true })
            .typeText('#txtDescripcionPerfil input', PERFIL_QA.descripcion, { replace: true })
            .click('#BtnGuardarPerfiles_btn');
        const aviso = Selector('.swal2-popup').filterVisible().withText(/Registro guardado/i);
        await t
            .expect(aviso.with({ timeout: 10000 }).exists).ok('No se guardó el perfil de prueba')
            .click(aviso.find('button.swal2-cancel')); // "¿Deseas llenar la información adicional?" -> No
    }
    await t.click(Selector('#TabsMenu .dx-icon.dx-icon-close.erp-tab-close')).wait(1000);
}

const casilla = id => Selector(`#${id} .dx-checkbox`);

/** Estado (true/false) de cada casilla de permisos. */
export async function leerPermisos360(t, ids) {
    const estados = [];
    for (const id of ids) {
        await t.expect(casilla(id).with({ timeout: 15000 }).exists).ok(`No está la casilla de permiso #${id}`);
        estados.push((await casilla(id).getAttribute('aria-checked')) === 'true');
    }
    return estados;
}

/** Cambia cada casilla y devuelve el estado que debe quedar guardado. */
export async function alternarPermisos360(t, ids) {
    const antes = await leerPermisos360(t, ids);
    for (const id of ids) {
        await t.click(casilla(id).find('.dx-checkbox-icon')).wait(300);
    }
    // Marcar una opción padre también cambia sus hijas, así que se lee el resultado real después de todos los clics.
    const despues = await leerPermisos360(t, ids);
    await t.expect(despues.some((valor, i) => valor !== antes[i])).ok('Los clics no cambiaron ninguna casilla de permisos');
    return despues;
}

/** Expande la primera rama recogida del árbol de permisos (Administración). */
export async function expandirArbolPermisos360(t, arbol) {
    const recogida = Selector(`${arbol} .dx-treelist-collapsed`).filterVisible();
    await t
        .expect(recogida.with({ timeout: 20000 }).exists).ok(`No cargó el árbol ${arbol}`)
        .click(recogida.nth(0))
        .wait(2000);
}

/** Popup de edición de un grid: casilla por su campo (id termina en _<campo>). */
export const casillaPopup360 = campo => popupEdicion360.find(`[id$="_${campo}"]`);

export async function marcarCasillaPopup360(t, campo, valor) {
    const c = casillaPopup360(campo);
    await t.expect(c.with({ timeout: 10000 }).visible).ok(`No está la casilla ${campo} en el popup`);
    if (((await c.getAttribute('aria-checked')) === 'true') !== valor) {
        await t.click(c.find('.dx-checkbox-icon'));
    }
    await t.expect(c.getAttribute('aria-checked')).eql(String(valor));
}

/** Guardar del popup de edición y espera el aviso del ERP. */
export async function guardarPopupSeguridad360(t, mensaje) {
    await t
        .click(popupEdicion360.find('.dx-button[aria-label="Guardar"]'))
        .expect(toast360(mensaje).with({ timeout: 15000 }).exists).ok(`No salió "${mensaje}"`)
        .expect(popupEdicion360.exists).notOk('El popup de edición no se cerró', { timeout: 10000 });
}

/** Eliminar de la fila (aria-label) con la confirmación .swal2-confirm. */
export async function eliminarFilaSeguridad360(t, fila, mensaje) {
    const confirmar = Selector('.swal2-popup button.swal2-confirm').filterVisible();
    await t
        .click(fila.find('[aria-label="Eliminar"]'))
        .expect(confirmar.with({ timeout: 10000 }).exists).ok('No pidió confirmación para eliminar')
        .click(confirmar)
        .expect(toast360(mensaje).with({ timeout: 15000 }).exists).ok(`No salió "${mensaje}"`);
}
