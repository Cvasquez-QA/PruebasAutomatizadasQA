import { test, expect } from '@playwright/test';
import {
    abrirMaestros360,
    btnConfirmarDialogo,
    cerrarPestana360,
    cerrarSesion360,
    escribir,
    esVisible,
    ingresarAplicacion,
    textoExacto
} from '../../../Funciones/HelpersHgi360PW.js';
import { testAdminConfig } from '../../../ParametrosPruebas/ParametrosPruebas.js';

/*
 * Previsualización de formatos desde el maestro de Transacciones (Administrativo Enterprise, test.hgi360.com).
 *
 * Revisado en el navegador el 27-nov-2026:
 *  - En el formulario de la transacción, junto al campo Formato (#TxtTransaccion_Formato_lista), está el botón
 *    #BtnTransaccion_PrevisualizarFormato (vista rápida). Abre un popup con el PDF en
 *    #iframe_Transaccion_PrevisualizarFormato y el botón #BtnTransaccion_PrevFormato_SeleccionCompleta.
 *  - "Selección completa" abre la pestaña "Previsualizar Formatos" con: Tipo de formato, Formato,
 *    Transacción (Dato1, lookup), Documento (Dato2) y el visor #iframePrevisualizarFormatos_Viewer;
 *    el botón Ver (#BtnPrevisualizarFormatos_Ver) regenera la vista con los datos elegidos.
 *
 * Una transacción nueva sin guardar no muestra la vista rápida: es el comportamiento esperado (no se prueba).
 */

const TX = '01FE';
// Factura 01FE enviada a la DIAN el 25-nov-2026 en TEST DB 8902 (se usa para la vista con documento)
const DOCUMENTO = '994381654';

const GRID_TX = '[data-testid="gridTransacciones"]';
const BTN_VISTA_RAPIDA = '#BtnTransaccion_PrevisualizarFormato';
const POPUP_RAPIDA = page => page.locator('.dx-overlay-content')
    .filter({ has: page.locator('#BtnTransaccion_PrevFormato_SeleccionCompleta') }).filter({ visible: true });
const VISOR = '#iframePrevisualizarFormatos_Viewer';
const CAMPO = {
    tipo: '#txtPrevisualizarFormatos_TipoFormato',
    formato: '#txtPrevisualizarFormatos_Formato',
    transaccion: '#txtPrevisualizarFormatos_Dato1',
    documento: '#txtPrevisualizarFormatos_Dato2'
};
const MENSAJE = page => page.locator('.swal2-popup, .erp-toast').filter({ visible: true });

/* -------------------------------- utilidades -------------------------------- */

/** Texto que muestra un campo DevExtreme (lookup o caja de texto). */
async function valorCampo(page, selector) {
    return page.locator(selector).first().evaluate(nodo => {
        const lookup = nodo.querySelector('.dx-lookup-field');
        if (lookup) {
            return lookup.textContent.trim();
        }
        const input = nodo.querySelector('input.dx-texteditor-input');
        return input ? input.value.trim() : '';
    });
}

/** Lee el blob del iframe y devuelve tipo y tamaño (el visor muestra un PDF generado en el navegador). */
async function pdfDelIframe(page, selector) {
    const iframe = page.locator(selector).first();
    await expect(iframe, `No apareció el visor ${selector}`).toBeVisible({ timeout: 30000 });
    await expect.poll(() => iframe.getAttribute('src'), { message: `El visor ${selector} no cargó la vista previa`, timeout: 60000 })
        .toMatch(/^blob:|^https?:/);
    const src = await iframe.getAttribute('src');
    const info = await page.evaluate(async url => {
        const blob = await fetch(url).then(r => r.blob());
        return { tipo: blob.type, tamano: blob.size };
    }, src);
    return { src, ...info };
}

async function elegirOpcion(page, campo, opcion) {
    // La lista carga sus datos después de abrir; se reintenta el clic si el popover no aparece
    const lista = page.locator('.dx-overlay-content').filter({ has: page.locator('.dx-list') }).filter({ visible: true });
    for (let intento = 0; intento < 3 && !await esVisible(lista.first(), 500); intento++) {
        const campoLookup = page.locator(`${campo} .dx-lookup-field`).first();
        await campoLookup.scrollIntoViewIfNeeded();
        await campoLookup.click();
        await esVisible(lista.first(), 5000);
    }
    await expect(lista.first(), `No se abrió la lista de ${campo}`).toBeVisible({ timeout: 10000 });
    const buscador = lista.locator('input.dx-texteditor-input');
    if (typeof opcion === 'string' && await esVisible(buscador.first(), 2000)) {
        await buscador.first().pressSequentially(opcion);
        await page.waitForTimeout(1500);
    }
    const item = typeof opcion === 'string'
        ? lista.locator('.dx-list-item-content').filter({ hasText: new RegExp(`^\\s*${opcion}\\s+-`) })
        : lista.locator('.dx-list-item-content').filter({ hasText: opcion });
    await expect(item.first(), `No apareció la opción ${opcion} en ${campo}`).toBeVisible({ timeout: 20000 });
    await item.first().click();
    await page.waitForTimeout(1000);
}

/**
 * Devuelve el código del formato de la transacción en edición. Espera a que el formulario cargue sus datos
 * y, si la transacción no tiene formato, le asigna el primero de la lista (sin guardar la transacción).
 */
async function asegurarFormato(page) {
    const oculto = page.locator('#TxtTransaccion_Formato_lista input[type="hidden"]').first();
    const inicio = Date.now();
    let codigo = '';
    while (!codigo && Date.now() - inicio < 10000) {
        codigo = (await oculto.inputValue().catch(() => '')).trim();
        if (!codigo) {
            await page.waitForTimeout(500);
        }
    }
    if (!codigo) {
        await elegirOpcion(page, '#TxtTransaccion_Formato_lista', /^\s*\d+\s+-\s+/);
        const texto = await valorCampo(page, '#TxtTransaccion_Formato_lista');
        codigo = (texto.match(/^\s*(\d+)\s+-/) || [])[1] || (await oculto.inputValue()).trim();
        console.log(`La transacción ${TX} no tenía formato: se le asignó "${texto}" (sin guardar)`);
    }
    expect(codigo, `No se pudo asignar un formato a la transacción ${TX}`).not.toBe('');
    await expect(page.locator(BTN_VISTA_RAPIDA), 'El botón de vista rápida sigue deshabilitado')
        .not.toHaveAttribute('aria-disabled', 'true', { timeout: 10000 });
    return codigo;
}

async function abrirTransacciones(page) {
    await abrirMaestros360(page, 'Transacciones');
    await expect(page.locator(`${GRID_TX} .dx-datagrid-search-panel .dx-texteditor-input`).first(),
        'No apareció el buscador de Transacciones').toBeVisible({ timeout: 60000 });
}

async function editarTransaccion(page, codigo) {
    await escribir(page.locator(`${GRID_TX} .dx-datagrid-search-panel .dx-texteditor-input`).first(), codigo);
    await page.waitForTimeout(2000);
    const fila = page.locator(`${GRID_TX} tr.dx-data-row`)
        .filter({ has: page.locator('td').filter({ hasText: textoExacto(codigo) }) });
    await expect(fila.first(), `No se encontró la transacción ${codigo}`).toBeVisible({ timeout: 15000 });
    await fila.first().locator('[aria-label="Editar"]').click();
    await expect(page.locator(BTN_VISTA_RAPIDA), 'No se abrió el formulario de la transacción').toBeVisible({ timeout: 20000 });
}

/** Sale del formulario sin guardar (acepta el aviso de descartar cambios si aparece). */
async function cancelarTransaccion(page) {
    const cancelar = page.locator('#BtnCancelarTransaccion').filter({ visible: true });
    if (await esVisible(cancelar.first(), 3000)) {
        await cancelar.first().click();
        if (await esVisible(btnConfirmarDialogo(page).first(), 3000)) {
            await btnConfirmarDialogo(page).first().click();
        }
    }
}

/* ---------------------------------- pruebas --------------------------------- */

test.describe('PW006 Previsualizar formato desde Transacciones - Admin Enterprise - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
        await ingresarAplicacion(page, testAdminConfig);
        await abrirTransacciones(page);
    });

    test.afterEach(async ({ page }) => {
        await cancelarTransaccion(page).catch(() => undefined);
        await cerrarPestana360(page).catch(() => undefined);
        await cerrarSesion360(page).catch(() => undefined);
    });

    test('Vista rápida y Selección completa desde 01FE: carga datos y regenera con el documento', async ({ page }) => {
        await editarTransaccion(page, TX);

        // 1. Vista rápida
        const codigoFormato = await asegurarFormato(page);
        await page.locator(BTN_VISTA_RAPIDA).click();
        await expect(POPUP_RAPIDA(page).first(), 'No se abrió la vista rápida del formato').toBeVisible({ timeout: 20000 });
        const rapida = await pdfDelIframe(page, '#iframe_Transaccion_PrevisualizarFormato');
        expect(rapida.tipo, 'La vista rápida no muestra un PDF').toBe('application/pdf');
        expect(rapida.tamano, 'La vista rápida llegó vacía').toBeGreaterThan(1000);

        // 2. Vista completa
        await page.locator('#BtnTransaccion_PrevFormato_SeleccionCompleta').click();
        await expect(page.locator('#TabsMenu .dx-tab').filter({ hasText: 'Previsualizar Formatos' }).first(),
            'No se abrió la pantalla Previsualizar Formatos').toBeVisible({ timeout: 30000 });
        await expect(page.locator(CAMPO.formato).first()).toBeVisible({ timeout: 30000 });
        await expect.poll(() => valorCampo(page, CAMPO.formato), { message: 'No se cargó el Formato', timeout: 20000 })
            .toMatch(new RegExp(`^${codigoFormato}\\s+-\\s+`));
        expect(await valorCampo(page, CAMPO.tipo), 'No se cargó el Tipo de formato').not.toBe('');
        const completa = await pdfDelIframe(page, VISOR);
        expect(completa.tipo, 'La vista completa no se generó automáticamente').toBe('application/pdf');
        expect(completa.tamano, 'El previsualizador no muestra datos (PDF vacío)').toBeGreaterThan(1000);

        // 3. Se diligencian Transacción y Documento, se pulsa Ver y se ve el documento seleccionado
        await elegirOpcion(page, CAMPO.transaccion, TX);
        await expect.poll(() => valorCampo(page, CAMPO.transaccion), { message: `No quedó la transacción ${TX}` })
            .toMatch(/PRUEBA FACTURA DE VENTA ELECTRONICA QA|01FE/);
        await escribir(page.locator(`${CAMPO.documento} input.dx-texteditor-input`).first(), DOCUMENTO);
        await page.keyboard.press('Tab');
        await expect(page.locator(`${CAMPO.documento} input.dx-texteditor-input`).first()).toHaveValue(DOCUMENTO);
        await page.locator('#BtnPrevisualizarFormatos_Ver').click();
        await expect.poll(() => page.locator(VISOR).first().getAttribute('src'),
            { message: 'La vista previa no se regeneró con el documento elegido', timeout: 60000 }).not.toBe(completa.src);
        const conDocumento = await pdfDelIframe(page, VISOR);
        expect(conDocumento.tipo).toBe('application/pdf');
        expect(conDocumento.tamano, `La vista con el documento ${DOCUMENTO} es igual a la vista sin documento`)
            .not.toBe(completa.tamano);
        await expect(MENSAJE(page).filter({ hasText: /error|no se encontr/i }), 'La app mostró un error al previsualizar').toHaveCount(0);

        // 4. Se cierra Previsualizar Formatos y se vuelve a la pestaña Transacciones
        //    (cerrarPestana360 cierra la primera pestaña, que es Transacciones; por eso se cierra esta por su nombre)
        const pestanaPrevisualizar = page.locator('#TabsMenu .dx-tab').filter({ hasText: 'Previsualizar Formatos' }).first();
        await pestanaPrevisualizar.locator('.erp-tab-close').click();
        await expect(pestanaPrevisualizar, 'No se cerró la pestaña Previsualizar Formatos').toHaveCount(0, { timeout: 10000 });
        const pestanaTransacciones = page.locator('#TabsMenu .dx-tab').filter({ hasText: textoExacto('Transacciones') }).first();
        await pestanaTransacciones.click();
        await expect(page.locator(BTN_VISTA_RAPIDA), 'No se volvió al formulario de la transacción').toBeVisible({ timeout: 15000 });
    });
});
