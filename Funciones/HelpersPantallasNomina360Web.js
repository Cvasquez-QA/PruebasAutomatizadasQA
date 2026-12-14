import { Selector } from 'testcafe';
import { cerrarPestana360 } from './HelpersHgi360Web.js';

/**
 * TestCafe: pantallas de Nómina 360 (test.hgi360.com, AutNomina) revisadas en vivo el 14-dic-2026 en la empresa 8902.
 * Mismas funciones que Funciones/HelpersPantallasNomina360PW.js. Pruebas de humo: abren la opción, validan que cargue
 * y que el ERP no muestre errores. No ejecutan procesos ni generan archivos.
 */

const escaparRegex = texto => String(texto).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const textoExacto = texto => new RegExp(`^\\s*${escaparRegex(texto)}\\s*$`);
const panelActivo = () => Selector('.shell-tab-pane.is-active').filterVisible();

export async function sinErrorNomina360(t, contexto) {
    const error = Selector('.erp-toast[data-type="error"], .erp-form-error__text').filterVisible();
    if (await error.with({ timeout: 1500 }).exists) {
        await t.expect(false).ok(`${contexto}: ${(await error.innerText).trim()}`);
    }
}

export async function abrirOpcionNomina360(t, modulo, opcion, tarjeta = null) {
    await t.switchToMainWindow();
    const boton = Selector('#ErpSidebarModulos span').withText(textoExacto(modulo));
    await t.expect(boton.with({ timeout: 30000 }).exists).ok(`No apareció el módulo ${modulo} en el menú lateral`);
    let tarjetas = Selector('#ErpMenuCardGrid article');
    if (tarjeta) {
        tarjetas = tarjetas.filter(nodo => {
            const titulo = nodo.querySelector('.erp-menu-card-title');
            return !!titulo && titulo.textContent.replace(/\s+/g, ' ').trim() === buscada;
        }, { buscada: tarjeta });
    }
    const destino = tarjetas.find('.erp-menu-child-text').withText(textoExacto(opcion));
    for (let intento = 0; intento < 3; intento++) {
        await t.click(boton.nth(0));
        if (await destino.with({ timeout: 15000 }).exists) break;
    }
    if (!await destino.filterVisible().with({ timeout: 1000 }).exists) {
        const verMas = destino.parent('article').find('.erp-menu-card-vermas');
        if (await verMas.exists) await t.click(verMas);
    }
    await t
        .expect(destino.filterVisible().with({ timeout: 8000 }).exists)
        .ok(`No se encontró "${opcion}"${tarjeta ? ` (${tarjeta})` : ''} en el menú ${modulo}`)
        .click(destino.filterVisible().nth(0));
}

export async function validarPantallaNomina360(t, p) {
    await abrirOpcionNomina360(t, p.modulo, p.opcion, p.tarjeta);
    for (const selector of p.elementos) {
        await t.expect(Selector(selector).filterVisible().with({ timeout: 20000 }).exists).ok(`${p.opcion}: no apareció ${selector}`);
    }
    if (p.titulo) {
        await t.expect(panelActivo().innerText).contains(p.titulo, `${p.opcion}: no se ve "${p.titulo}"`, { timeout: 10000 });
    }
    if (p.despues) await p.despues(t);
    await sinErrorNomina360(t, p.opcion);
    await cerrarPestana360(t);
    await t.wait(1000);
}

export async function elegirEnLookupNomina360(t, selector, opcion, filtro = null) {
    await t.click(Selector(`${selector} .dx-lookup-field, ${selector}.dx-lookup-field`).filterVisible().nth(0));
    const overlay = Selector('.dx-overlay-content').filterVisible();
    if (filtro !== null) {
        const buscar = overlay.find('input').filterVisible();
        await t
            .expect(buscar.with({ timeout: 10000 }).exists).ok(`No se abrió la lista de ${selector}`)
            .typeText(buscar, String(filtro), { replace: true })
            .wait(2000);
    }
    const item = overlay.find('.dx-list-item').filterVisible().withText(opcion);
    await t
        .expect(item.with({ timeout: 15000 }).exists).ok(`No apareció "${opcion}" en ${selector}`)
        .click(item.nth(0))
        .wait(1500);
}

export async function generarReportesNomina360(t, opcion, plantillas, conDatos = [], tarjeta = null) {
    await abrirOpcionNomina360(t, 'Reportes', opcion, tarjeta);
    const lista = panelActivo().find('[id$="_SlbListaPlantillas"]');
    await t.expect(lista.filterVisible().with({ timeout: 20000 }).exists).ok(`No cargó la lista de plantillas de ${opcion}`);
    for (const plantilla of plantillas) {
        const item = Selector('.dx-overlay-content').filterVisible().find('.dx-list-item').withText(textoExacto(plantilla));
        await t
            .click(lista.filterVisible().nth(0))
            .expect(item.with({ timeout: 10000 }).exists).ok(`No existe la plantilla ${plantilla} en ${opcion}`)
            .click(item.nth(0))
            .wait(1500)
            .click(panelActivo().find('[id$="_BtnGenerar"]').filterVisible().nth(0))
            .wait(3000);
        const grid = panelActivo().find('[id$="_GridReportes"]');
        const filas = grid.find('tr.dx-data-row, tr.dx-group-row');
        if (conDatos.includes(plantilla)) {
            await t.expect(filas.with({ timeout: 60000 }).exists).ok(`${opcion} > ${plantilla} no trajo filas`);
        } else {
            let respondio = false;
            for (const inicio = Date.now(); !respondio && Date.now() - inicio < 60000;) {
                respondio = await filas.exists || /No se encontraron datos/i.test(await grid.innerText);
                if (!respondio) await t.wait(1000);
            }
            await t.expect(respondio).ok(`${opcion} > ${plantilla} no respondió`);
        }
        await sinErrorNomina360(t, `${opcion} > ${plantilla}`);
    }
    await cerrarPestana360(t);
    await t.wait(1000);
}
