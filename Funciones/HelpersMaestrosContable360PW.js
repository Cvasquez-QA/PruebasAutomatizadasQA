import { expect } from '@playwright/test';
import { abrirMaestros360, cerrarPestana360, escribir, existe, textoExacto } from './HelpersHgi360PW.js';

/**
 * CRUD de los maestros React nuevos del Contable 360 (grabados en vivo el 13-dic-2026):
 * lista con buscador (.dx-datagrid-search-panel), botón Nuevo #BtnNuevo<X>, formulario #PnlGestion<X> o
 * #PnlMaestroGestion<X>, acciones por fila con aria-label (Ver/Editar/Eliminar/Duplicar), confirmación
 * .swal2-confirm y mensajes .erp-toast__title "Registro almacenado/actualizado/eliminado con éxito".
 *
 * m = {
 *   opcion: 'Plan de Cuentas',                 // texto del menú Maestros
 *   grid: '#PnlGridPlanContable',              // contenedor de la lista
 *   btnNuevo: '#BtnNuevoPlanContable',
 *   formulario: '#PnlGestionPlanContable',
 *   btnGuardar: '#BtnGuardarPlanContable',
 *   codigo: '11050599',                        // texto que identifica la fila
 *   crear: [{ id: 'TxtPlanContable_Codigo', valor: '11050599' }, { id: 'TxtPlancontable_Tercero', check: true },
 *           { id: 'txtTercero_Tipo_Id', lookup: 'NI' }],   // valor | check | lookup (dx-lookup)
 *   btnRefrescar: '#BtnRefreshTerceros',       // opcional: refresca la lista antes de buscar tras eliminar
 *   editar: [{ id: 'TxtPlanContable_Descripcion', valor: 'NUEVO' }],
 *   textoCreado: 'QA CUENTA PRUEBA', textoEditado: 'QA CUENTA PRUEBA EDITADA'
 * }
 */

export const toastContable360 = (page, texto) => page.locator('.erp-toast__title').filter({ hasText: texto });
const confirmar = page => page.locator('.swal2-popup button.swal2-confirm').filter({ visible: true });
const buscador = (page, m) => page.locator(`${m.grid} .dx-datagrid-search-panel input`).filter({ visible: true });
const fila = (page, m) => page.locator(`${m.grid} tr.dx-data-row`).filter({ hasText: m.codigo, visible: true });
const accion = (page, m, nombre) => fila(page, m).locator(`[aria-label="${nombre}"]`);

export async function buscarMaestroContable360(page, m, texto = m.codigo) {
    await escribir(buscador(page, m), texto);
    await page.waitForTimeout(1500);
}

async function llenarCampos(page, campos) {
    for (const c of campos) {
        const campo = page.locator(`#${c.id}`).filter({ visible: true }).first();
        await expect(campo, `No está el campo #${c.id}`).toBeVisible({ timeout: 10000 });
        if (c.check) {
            await campo.click();
        } else if (c.lookup) {
            // dx-lookup (p. ej. Tipo de identificación de Terceros): abre la lista y elige "<código> - ..."
            await campo.locator('.dx-lookup-field').click();
            const item = page.locator('.dx-overlay-content .dx-list-item').filter({ hasText: new RegExp(`^\\s*${c.lookup} -`), visible: true }).first();
            await expect(item, `No está la opción ${c.lookup} en #${c.id}`).toBeVisible({ timeout: 10000 });
            await item.click();
        } else {
            await escribir(campo.locator('input').filter({ visible: true }), c.valor);
            if (c.enter) await page.keyboard.press('Enter');
        }
    }
}

async function guardar(page, m, mensaje) {
    await page.locator(m.btnGuardar).filter({ visible: true }).first().click();
    // 14-dic-2026: algunos (p. ej. Herramientas > Perfiles) no muestran el toast al crear sino el aviso
    // "Registro guardado ¿Deseas llenar la información adicional?"; se acepta cualquiera de los dos.
    const avisoGuardado = page.locator('.swal2-popup').filter({ hasText: /Registro guardado/i, visible: true });
    await expect(toastContable360(page, mensaje).or(avisoGuardado).first(), `No salió "${mensaje}" en ${m.opcion}`)
        .toBeVisible({ timeout: 10000 });
    // Terceros pregunta "¿Deseas llenar la información adicional?" y Formatos "¿Deseas editar el diseño del formato?": se responde No/Cancelar.
    const adicional = page.locator('.swal2-popup').filter({ hasText: /información adicional|editar el diseño/i, visible: true });
    if (await existe(adicional, 2000)) {
        await adicional.locator('button.swal2-cancel').click();
    }
}

export async function eliminarMaestroContable360(page, m) {
    await accion(page, m, 'Eliminar').first().click();
    await expect(confirmar(page).first(), `No pidió confirmación para eliminar en ${m.opcion}`).toBeVisible({ timeout: 10000 });
    await confirmar(page).first().click();
    await expect.poll(async () => {
        if (m.btnRefrescar) await page.locator(m.btnRefrescar).filter({ visible: true }).first().click();
        await buscarMaestroContable360(page, m);
        return fila(page, m).count();
    }, { message: `${m.codigo} sigue en ${m.opcion} después de eliminar`, timeout: 15000 }).toBe(0);
}

export async function abrirMaestroContable360(page, m) {
    // m.modulo (opcional, 14-dic-2026): abre <modulo> > <opcion> en vez de Maestros (p. ej. Herramientas > Perfiles)
    if (m.modulo) await abrirOpcionContable360(page, m.modulo, m.opcion);
    else await abrirMaestros360(page, m.opcion);
    await expect(page.locator(m.btnNuevo).first(), `No cargó la lista de ${m.opcion}`).toBeVisible({ timeout: 20000 });
}

/** Abre el maestro, borra el registro de prueba si quedó de antes, crea, edita y elimina. */
export async function ejecutarCrudMaestroContable360(page, m) {
    await abrirMaestroContable360(page, m);
    await buscarMaestroContable360(page, m);
    if (await existe(fila(page, m), 2000)) {
        await eliminarMaestroContable360(page, m);
    }

    // Crear
    await page.locator(m.btnNuevo).first().click();
    await expect(page.locator(m.formulario).first(), `No abrió el formulario de ${m.opcion}`).toBeVisible({ timeout: 10000 });
    await llenarCampos(page, m.crear);
    if (m.antesDeGuardar) await m.antesDeGuardar(page);
    await guardar(page, m, /almacenado con éxito/i);
    await buscarMaestroContable360(page, m);
    await expect(fila(page, m).first(), `No aparece ${m.codigo} en ${m.opcion}`).toContainText(m.textoCreado, { timeout: 10000 });

    // Editar
    await accion(page, m, 'Editar').first().click();
    await expect(page.locator(m.formulario).first(), `No abrió la edición de ${m.opcion}`).toBeVisible({ timeout: 10000 });
    await page.waitForTimeout(1000);
    await llenarCampos(page, m.editar);
    await guardar(page, m, /actualizado con éxito/i);
    await buscarMaestroContable360(page, m);
    await expect(fila(page, m).first(), `No quedó editado ${m.codigo} en ${m.opcion}`).toContainText(m.textoEditado, { timeout: 10000 });

    // Eliminar
    await eliminarMaestroContable360(page, m);
    await cerrarPestana360(page);
}

/**
 * Abre <modulo> > <opcion> del menú de tarjetas cuando HelpersHgi360PW no trae un atajo para ese módulo
 * (p. ej. 'Recepción DIAN' > 'Adquiriente'). La opción se busca con texto exacto y se abre su "Ver más" si hace falta.
 */
export async function abrirOpcionContable360(page, modulo, opcion) {
    const boton = page.locator('#ErpSidebarModulos span').filter({ hasText: modulo });
    await expect(boton.first(), `No apareció el módulo ${modulo} en el menú lateral`).toBeAttached({ timeout: 30000 });
    const tarjeta = page.locator('#ErpMenuCardGrid .erp-menu-child-text').filter({ hasText: textoExacto(opcion) });
    for (let intento = 0; intento < 3; intento++) {
        await boton.first().click();
        if (await existe(tarjeta, 15000)) break;
    }
    if (!await existe(tarjeta.filter({ visible: true }), 1000)) {
        const verMas = tarjeta.first().locator('xpath=ancestor::article[1]').locator('.erp-menu-card-vermas');
        if (await existe(verMas)) await verMas.first().click();
    }
    await expect(tarjeta.filter({ visible: true }).first(), `No se encontró "${opcion}" en el menú ${modulo}`).toBeVisible({ timeout: 8000 });
    await tarjeta.filter({ visible: true }).first().click();
}

/** Falla si el ERP mostró un toast de error o un mensaje de error del formulario. */
export async function sinErrorContable360(page, contexto) {
    const error = page.locator('.erp-toast[data-type="error"], .erp-form-error__text').filter({ visible: true });
    if (await existe(error, 1500)) {
        expect(false, `${contexto}: ${(await error.first().innerText()).trim()}`).toBeTruthy();
    }
}
