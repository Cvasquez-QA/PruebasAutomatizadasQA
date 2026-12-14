import { Selector } from 'testcafe';
import { abrirMaestros360, cerrarPestana360 } from './HelpersHgi360Web.js';

/**
 * TestCafe: CRUD de los maestros React nuevos del Contable 360 (grabados en vivo el 13-dic-2026).
 * Mismo objeto m que Funciones/HelpersMaestrosContable360PW.js:
 * { opcion, grid, btnNuevo, formulario, btnGuardar, codigo, crear: [{id, valor} | {id, check: true} | {id, lookup: 'NI'}],
 *   editar, textoCreado, textoEditado, btnRefrescar? }
 */

export const toastContable360 = texto => Selector('.erp-toast__title').withText(texto);
const confirmar = Selector('.swal2-popup button.swal2-confirm').filterVisible();
const buscador = m => Selector(`${m.grid} .dx-datagrid-search-panel input`).filterVisible();
const fila = m => Selector(`${m.grid} tr.dx-data-row`).withText(m.codigo).filterVisible();
const accion = (m, nombre) => fila(m).find(`[aria-label="${nombre}"]`);

export async function buscarMaestroContable360(t, m, texto = m.codigo) {
    await t.typeText(buscador(m), texto, { replace: true }).wait(1500);
}

async function llenarCampos(t, campos) {
    for (const c of campos) {
        const campo = Selector(`#${c.id}`).filterVisible();
        await t.expect(campo.with({ timeout: 10000 }).exists).ok(`No está el campo #${c.id}`);
        if (c.check) {
            await t.click(campo);
        } else if (c.lookup) {
            // dx-lookup (p. ej. Tipo de identificación de Terceros): abre la lista y elige "<código> - ..."
            const item = Selector('.dx-overlay-content .dx-list-item').filterVisible().withText(new RegExp(`^\\s*${c.lookup} -`));
            await t
                .click(campo.find('.dx-lookup-field'))
                .expect(item.with({ timeout: 10000 }).visible).ok(`No está la opción ${c.lookup} en #${c.id}`)
                .click(item);
        } else {
            await t.typeText(campo.find('input').filterVisible(), String(c.valor), { replace: true });
            if (c.enter) await t.pressKey('enter');
        }
    }
}

async function guardar(t, m, mensaje) {
    await t.click(Selector(m.btnGuardar).filterVisible());
    // 14-dic-2026: algunos (p. ej. Herramientas > Perfiles) no muestran el toast al crear sino el aviso
    // "Registro guardado ¿Deseas llenar la información adicional?"; se acepta cualquiera de los dos.
    const avisoGuardado = Selector('.swal2-popup').filterVisible().withText(/Registro guardado/i);
    const inicio = Date.now();
    while (!await toastContable360(mensaje).exists && !await avisoGuardado.exists && Date.now() - inicio < 10000) {
        await t.wait(300);
    }
    await t.expect(await toastContable360(mensaje).exists || await avisoGuardado.exists)
        .ok(`No salió el mensaje ${mensaje} en ${m.opcion}`);
    // Terceros pregunta "¿Deseas llenar la información adicional?" y Formatos "¿Deseas editar el diseño del formato?": se responde No/Cancelar.
    const adicional = Selector('.swal2-popup').filterVisible().withText(/información adicional|editar el diseño/i);
    if (await adicional.with({ timeout: 2000 }).exists) {
        await t.click(adicional.find('button.swal2-cancel'));
    }
}

export async function eliminarMaestroContable360(t, m) {
    await t
        .click(accion(m, 'Eliminar'))
        .expect(confirmar.with({ timeout: 10000 }).visible).ok(`No pidió confirmación para eliminar en ${m.opcion}`)
        .click(confirmar)
        .wait(2500);
    if (m.btnRefrescar) await t.click(Selector(m.btnRefrescar).filterVisible()).wait(1500);
    await buscarMaestroContable360(t, m);
    await t.expect(fila(m).exists).notOk(`${m.codigo} sigue en ${m.opcion} después de eliminar`, { timeout: 10000 });
}

export async function abrirMaestroContable360(t, m) {
    // m.modulo (opcional, 14-dic-2026): abre <modulo> > <opcion> en vez de Maestros (p. ej. Herramientas > Perfiles)
    if (m.modulo) await abrirOpcionContable360(t, m.modulo, m.opcion);
    else await abrirMaestros360(t, m.opcion);
    await t.expect(Selector(m.btnNuevo).with({ timeout: 20000 }).visible).ok(`No cargó la lista de ${m.opcion}`);
}

/** Abre el maestro, borra el registro de prueba si quedó de antes, crea, edita y elimina. */
export async function ejecutarCrudMaestroContable360(t, m) {
    await abrirMaestroContable360(t, m);
    await buscarMaestroContable360(t, m);
    if (await fila(m).with({ timeout: 2000 }).exists) {
        await eliminarMaestroContable360(t, m);
    }

    // Crear
    await t
        .click(Selector(m.btnNuevo).filterVisible())
        .expect(Selector(m.formulario).with({ timeout: 10000 }).visible).ok(`No abrió el formulario de ${m.opcion}`);
    await llenarCampos(t, m.crear);
    if (m.antesDeGuardar) await m.antesDeGuardar(t);
    await guardar(t, m, /almacenado con éxito/i);
    await buscarMaestroContable360(t, m);
    await t.expect(fila(m).innerText).contains(m.textoCreado, `No aparece ${m.codigo} en ${m.opcion}`);

    // Editar
    await t
        .click(accion(m, 'Editar'))
        .expect(Selector(m.formulario).with({ timeout: 10000 }).visible).ok(`No abrió la edición de ${m.opcion}`)
        .wait(1000);
    await llenarCampos(t, m.editar);
    await guardar(t, m, /actualizado con éxito/i);
    await buscarMaestroContable360(t, m);
    await t.expect(fila(m).innerText).contains(m.textoEditado, `No quedó editado ${m.codigo} en ${m.opcion}`);

    // Eliminar
    await eliminarMaestroContable360(t, m);
    await cerrarPestana360(t);
}

/**
 * Abre <modulo> > <opcion> del menú de tarjetas cuando HelpersHgi360Web no trae un atajo para ese módulo
 * (p. ej. 'Recepción DIAN' > 'Adquiriente'). La opción se busca con texto exacto y se abre su "Ver más" si hace falta.
 */
export async function abrirOpcionContable360(t, modulo, opcion) {
    const boton = Selector('#ErpSidebarModulos span').withText(modulo);
    await t.expect(boton.with({ timeout: 30000 }).exists).ok(`No apareció el módulo ${modulo} en el menú lateral`);
    const tarjeta = Selector('#ErpMenuCardGrid .erp-menu-child-text').filter(
        nodo => nodo.textContent.replace(/\s+/g, ' ').trim() === buscada, { buscada: opcion });
    for (let intento = 0; intento < 3; intento++) {
        await t.click(boton.nth(0));
        if (await tarjeta.with({ timeout: 15000 }).exists) break;
    }
    if (!await tarjeta.filterVisible().with({ timeout: 1000 }).exists) {
        const verMas = tarjeta.parent('article').find('.erp-menu-card-vermas');
        if (await verMas.exists) await t.click(verMas);
    }
    await t
        .expect(tarjeta.filterVisible().with({ timeout: 8000 }).exists).ok(`No se encontró "${opcion}" en el menú ${modulo}`)
        .click(tarjeta.filterVisible().nth(0));
}

/** Falla si el ERP mostró un toast de error o un mensaje de error del formulario. */
export async function sinErrorContable360(t, contexto) {
    const error = Selector('.erp-toast[data-type="error"], .erp-form-error__text').filterVisible();
    if (await error.with({ timeout: 1500 }).exists) {
        await t.expect(false).ok(`${contexto}: ${(await error.innerText).trim()}`);
    }
}
