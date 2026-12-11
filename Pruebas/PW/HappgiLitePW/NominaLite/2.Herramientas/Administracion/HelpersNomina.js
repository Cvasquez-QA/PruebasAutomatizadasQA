import {
    abrirHerramientas,
    cerrarPestana,
    entrarIframe,
    salirIframe,
    iframeTab,
    existe,
    esVisible
} from '../../../../../../Funciones/HelpersHappgiPW.js';

// Versión Playwright de los helpers de Nómina (antes TestCafe). Reciben `page` (el de HelpersHappgiPW.js,
// que dirige page.locator(...) al iframe de la pestaña abierta).

export const cerrarSwalSiVisible = async page => {
    const swal = page.locator('.swal2-container.swal2-shown');
    if (await existe(swal)) {
        const btnAceptar = page.locator('.swal2-actions button').filter({ hasText: 'Aceptar' });
        if (await existe(btnAceptar)) {
            await btnAceptar.first().click();
            await page.waitForTimeout(1500);
        }
    }
};

const selectorVisible = async (page, selector) => {
    const el = page.locator(selector);
    return (await existe(el)) && (await esVisible(el));
};

export const switchToContextoConSelector = async (page, selector) => {
    await salirIframe(page);
    if (await selectorVisible(page, selector)) {
        return;
    }

    const frames = iframeTab(page);
    const count = await frames.count();
    for (let i = 0; i < count; i++) {
        const frame = frames.nth(i);
        if (!(await frame.isVisible())) {
            continue;
        }
        await entrarIframe(page, frame);
        if (await selectorVisible(page, selector)) {
            return;
        }
        await salirIframe(page);
    }
};

export const switchToIframeParametros = async (page, tabSelector = null) => {
    const candidatos = [
        tabSelector,
        '#tabs_parametros_Nomina',
        '#tabs_parametros_Mensajes',
        '#tabs_parametros_Plantilla',
        '#tabs_parametros_Admin',
        '#PanelParametrosGenerales',
        '#BtnEditar'
    ].filter(Boolean);

    for (const selector of candidatos) {
        await switchToContextoConSelector(page, selector);
        if (await selectorVisible(page, selector)) {
            return;
        }
    }
};

export const ingresarFormatos = async page => {
    await abrirHerramientas(page, 'FORMATOS');
    await switchToContextoConSelector(page, '#gridFormatos');
};

export const ingresarParametros = async (page, tabSelector = null) => {
    await abrirHerramientas(page, 'PARÁMETROS');
    await switchToIframeParametros(page, tabSelector);
    if (tabSelector && (await selectorVisible(page, tabSelector))) {
        await page.locator(tabSelector).first().click();
        await page.waitForTimeout(1500);
    }
};

export const ingresarParametrosAno = async page => {
    await abrirHerramientas(page, 'PARAMETROS AÑO');
    await switchToContextoConSelector(page, '#gridParametrosAno');
};

export const editarParametros = async page => {
    const btnIcono = page.locator('#BtnEditar .dx-icon.dx-icon-edit').filter({ visible: true });
    if (await existe(btnIcono)) {
        await btnIcono.first().click();
    } else {
        await page.locator('#BtnEditar div').filter({ hasText: 'Editar' }).filter({ visible: true }).first().click();
    }
    await page.waitForTimeout(1500);
};

export const guardarParametros = async page => {
    await page.locator('#BtnGuardar span').filter({ hasText: 'Guardar' }).first().click();
    await page.waitForTimeout(2000);
    await page.locator('.swal2-actions button').filter({ hasText: 'Aceptar' }).first().click();
    await page.waitForTimeout(2000);
};

export const reabrirParametros = async (page, tabSelector = null) => {
    await cerrarPestana(page);
    await page.waitForTimeout(1000);
    await ingresarParametros(page, tabSelector);
    await editarParametros(page);
};
