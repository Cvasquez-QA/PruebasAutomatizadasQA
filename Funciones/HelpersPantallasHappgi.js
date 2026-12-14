import { Selector } from 'testcafe';
import { abrirMenuHappgi, cerrarPestana } from './HelpersHappgi.js';

/**
 * Pantallas de Happgi Plus (test.happgi.com, menú clásico #MenuPrincipal con pestañas iframe), revisadas en vivo el
 * 14-dic-2026 en la empresa 8902. Igual que HelpersPantallasHappgiPW.js pero para TestCafe.
 * Pruebas de humo: abren la opción, validan sus controles principales y que no salga error. No ejecutan procesos.
 */

/** Textos de los avisos del ERP que indican un error del servidor. */
export const PATRON_ERROR_HAPPGI = /error|exception|excepci[oó]n|no encontrado|not found|HttpError/i;

const escaparRegex = texto => String(texto).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Falla si quedó a la vista un aviso de error del ERP (SweetAlert de error, toast de error o modal de validaciones). */
export async function sinErrorHappgi(t, contexto) {
    const error = Selector('.swal2-icon-error, .dx-toast-error, .dx-error-row, #ModalValidaciones.show').filterVisible();
    // Algunos errores del servidor salen como aviso "Notificación" con ícono de advertencia (p. ej. Plan de Cuentas)
    const avisoError = Selector('.swal2-popup').filterVisible().withText(PATRON_ERROR_HAPPGI);
    if (await error.with({ timeout: 1500 }).exists || await avisoError.exists) {
        const popup = Selector('.swal2-popup, .dx-toast-error, .dx-error-row, #ModalValidaciones').filterVisible();
        const texto = await popup.innerText;
        await t.expect(false).ok(`${contexto}: ${String(texto).replace(/\s+/g, ' ').trim()}`);
    }
}

/** Espera a que desaparezca el reloj de carga de la pestaña (#divImgLoading). */
export async function esperarCargaHappgi(t, timeout = 60000) {
    await t.expect(Selector('#divImgLoading').filterVisible().exists).notOk('La pantalla no terminó de cargar', { timeout });
}

/** p = { modulo, opcion, elementos: ['#Id', ...], texto?, despues?: async t => {} } */
export async function validarPantallaHappgi(t, p) {
    await abrirMenuHappgi(t, p.modulo, p.opcion);
    for (const selector of p.elementos) {
        await t.expect(Selector(selector).filterVisible().exists)
            .ok(`${p.modulo} > ${p.opcion}: no apareció ${selector}`, { timeout: 30000 });
    }
    if (p.texto) {
        await t.expect(Selector('body').innerText).contains(p.texto, `${p.modulo} > ${p.opcion}: no se ve "${p.texto}"`, { timeout: 15000 });
    }
    if (p.despues) {
        await p.despues(t);
    }
    await sinErrorHappgi(t, `${p.modulo} > ${p.opcion}`);
    await cerrarPestana(t);
    await t.wait(1000);
}

async function elegirItemLookup(t, texto, contexto) {
    const item = Selector('.dx-overlay-content .dx-list-item').filterVisible()
        .withText(new RegExp(`^\\s*${escaparRegex(texto)}(?:\\s*🔒)?\\s*$`));
    await t.expect(item.exists).ok(`${contexto}: no existe "${texto}"`, { timeout: 45000 });
    await t.click(item.nth(0)).wait(1500);
}

/** Reportes > <opcion>: genera cada plantilla y valida que el grid responda (filas o "Sin datos") sin error. */
export async function generarReportesHappgi(t, opcion, plantillas, conDatos = []) {
    await abrirMenuHappgi(t, 'Reportes', opcion);
    const lista = Selector('[id$="_Lista_Plantillas"] .dx-lookup-field');
    const generar = Selector('[id$="_BtnGenerar"]');
    await t
        .expect(lista.filterVisible().exists).ok(`Reportes > ${opcion}: no cargó la lista de plantillas`, { timeout: 30000 })
        .expect(generar.filterVisible().exists).ok(`Reportes > ${opcion}: no apareció Generar`, { timeout: 10000 });
    for (const plantilla of plantillas) {
        await t.click(lista.nth(0));
        await elegirItemLookup(t, plantilla, `Reportes > ${opcion}`);
        await t.click(generar.nth(0)).wait(3000);
        await esperarCargaHappgi(t, 120000);
        const grid = Selector('[id$="_GridReportes"]');
        const filas = grid.find('tr.dx-data-row, tr.dx-group-row');
        if (conDatos.includes(plantilla)) {
            await t.expect(filas.exists).ok(`Reportes > ${opcion} > ${plantilla} no trajo filas`, { timeout: 60000 });
        } else {
            let ok = false;
            for (const inicio = Date.now(); !ok && Date.now() - inicio < 60000;) {
                ok = await filas.exists || await grid.find('.dx-datagrid-nodata').filterVisible().exists;
                if (!ok) await t.wait(1000);
            }
            await t.expect(ok).ok(`Reportes > ${opcion} > ${plantilla} no respondió`);
        }
        await sinErrorHappgi(t, `Reportes > ${opcion} > ${plantilla}`);
    }
    await cerrarPestana(t);
    await t.wait(1000);
}

/** Informes > <opcion> (diseñador). sufijo: Documentos -> IDocumentos. No guarda ni borra plantillas. */
export async function validarInformeHappgi(t, opcion, sufijo) {
    await validarPantallaHappgi(t, {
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

/** Herramientas > Parámetros > pestaña <clave>. Igual que en HelpersPantallasHappgiPW.js (cierra sin guardar). */
export async function validarPestanaParametrosHappgi(t, p) {
    await abrirMenuHappgi(t, 'Herramientas', 'Parámetros');
    const pestana = Selector(`#tabs_parametros_${p.clave}`);
    await t
        .expect(pestana.filterVisible().exists).ok(`Parámetros: no existe la pestaña ${p.clave}`, { timeout: 30000 })
        .click(pestana)
        .wait(1000)
        .expect(Selector(`#tabs_parametros_content_${p.clave}`).filterVisible().exists).ok(`Parámetros: no abrió ${p.clave}`, { timeout: 15000 });
    for (const id of p.ids || []) {
        await t.expect(Selector(`[id="${id}"]`).exists).ok(`Parámetros ${p.clave}: no existe ${id}`);
    }
    for (const sub of p.subpestanas || []) {
        await t.click(Selector(`#${sub}`)).wait(800);
        await sinErrorHappgi(t, `Parámetros ${p.clave} > ${sub}`);
    }
    if (p.grid) {
        await t.expect(Selector(`#${p.grid}`).filterVisible().exists).ok(`Parámetros ${p.clave}: no apareció ${p.grid}`, { timeout: 15000 });
    }
    await t
        .click('#BtnEditar')
        .expect(Selector('#BtnGuardar').filterVisible().exists).ok('Parámetros: no pasó a modo Editar', { timeout: 10000 });
    await sinErrorHappgi(t, `Parámetros ${p.clave}`);
    await cerrarPestana(t);
    await t.wait(1000);
}
