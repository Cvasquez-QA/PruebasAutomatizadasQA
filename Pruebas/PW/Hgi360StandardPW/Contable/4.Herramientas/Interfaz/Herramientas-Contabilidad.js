import { test, expect } from '@playwright/test';
import {
    abrirHerramientas360,
    abrirMovimientos360,
    cerrarSesion360,
    ingresarAplicacion,
    seleccionarOpcion,
    cerrarPestana360,
    escribir,
    existe,
    rutaArchivo
} from '../../../../../../Funciones/HelpersHgi360PW.js';
import { testContable8901Config, miContableConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';


const COMPROBANTE = 'INGRESOS';
const NUMERO_DOCUMENTO = '8';
const ARCHIVO_IMPORTAR = '..\\..\\..\\..\\..\\..\\Planos\\_uploads_\\ExportacionContable.csv';
const campoComprobante = page => page.locator('#filtros_ConDocumento_Comprobante');
const filtroComprobante = page => page.locator('[data-bind="dxControlsDescendantBindings: true"] .dx-texteditor-input');
const opcionIngresos = page => page.locator('[data-bind="dxControlsDescendantBindings: true"] .dx-checkbox-icon');
const avisoImportacion = page => page.locator('#swal2-html-container, .swal2-html-container.erp-swal-message');

async function consultarDocumentoIngresos(page) {
    await abrirMovimientos360(page, 'Documentos');
    await expect(campoComprobante(page).first(), 'No apareció el filtro de comprobante (¿se abrió Documentos de Contable?)').toBeAttached({ timeout: 15000 });
    await campoComprobante(page).locator('.dx-dropdowneditor-icon').first().click();
    await escribir(filtroComprobante(page), 'ingresos');
    await page.waitForTimeout(1000);
    await opcionIngresos(page).first().click();
    await page.locator('span').filter({ hasText: 'Aceptar' }).first().click();
    await escribir(page.locator('#filtros_ConDocumento_NumeroConDocumento .dx-texteditor-input'), NUMERO_DOCUMENTO);
    await page.locator('#BtnConsultarConDocumento span').filter({ hasText: 'Consultar' }).first().click();
}

async function ejecutarPruebaImportarExportar(page, config) {
    await ingresarAplicacion(page, config);

    // Eliminar el documento 8 de INGRESOS
    await consultarDocumentoIngresos(page);
    await page
    if (await existe(page.locator('[data-tooltip="Ver"] .erp-grid-action-glyph'))) {
        await page.locator('[data-tooltip="Ver"] .erp-grid-action-glyph').first().click();
        await page.locator('#PnlGestionConDocumentos span').filter({ hasText: 'Eliminar' }).first().click();
        await page.locator('button').filter({ hasText: 'Eliminar' }).first().click();
    }
    await cerrarPestana360(page);

    // Exportar INGRESOS y volver a importar el archivo
    await abrirHerramientas360(page, 'Importar/Exportar');
    await page.locator('#RgrTipoOperacion .dx-radiobutton-icon-dot').nth(1).click();
    await page.locator('#CmbComprobante .dx-lookup-field').first().click();
    await seleccionarOpcion(page, COMPROBANTE);
    await page.locator('#BtnGenerar .dx-icon.dx-icon-preferences').first().click();
    // await expect(page.locator('.erp-busy-overlay div').filter({ hasText: 'Exportando…' }).first(), 'No inició la exportación').toBeVisible();
    await page.locator('#RgrTipoOperacion .dx-radiobutton-icon-dot').nth(0).click();
    await page.locator('#LinkExaminarImportarExportarCon').first().click();
    await page.locator('#InputArchivoImportar').first().setInputFiles(rutaArchivo(ARCHIVO_IMPORTAR));
    await page.locator('#BtnGenerar .dx-icon.dx-icon-preferences').first().click();
    await page.locator('button').filter({ hasText: 'Aceptar' }).first().click();
    await expect(avisoImportacion(page).first(), 'No apareció el resultado de la importación').toBeVisible({ timeout: 30000 });
    await page.locator('button').filter({ hasText: 'Aceptar' }).first().click();
    await cerrarPestana360(page);

    // Validar que el documento 8 volvió a quedar
    await consultarDocumentoIngresos(page);
    await expect(page.locator('td').filter({ hasText: NUMERO_DOCUMENTO }).first(), `No se encontró el documento ${NUMERO_DOCUMENTO} después de importar`).toBeVisible();

    await cerrarPestana360(page);
    await cerrarSesion360(page);
}
/*
async function ejecutarPruebaHerramientasContabilidad(page, config) {
    await ingresarAplicacion(page, config);
        await abrirHerramientas360(page, 'Contabilidad');
        // Equivale a switchToIframe: lo que sigue (incluidos los desplegables de seleccionarOpcion) va dentro del iframe
        const frame = page.locator('iframe').and(page.locator('[id^="iframe_tab_"]')).first().contentFrame();
        await page.waitForTimeout(1500);
        //
        await frame.locator('#TxtContabilidad_Transaccion .dx-lookup-field').first().click();
    await seleccionarOpcion(frame, TRANSACCION);
    //.click('#txtContabilidad_Grupo .dx-texteditor-input')
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');
    await escribir(frame.locator('#txtContabilidad_Grupo .dx-texteditor-input'), GRUPO, { reemplazar: false });
    await frame.locator('#BtnContabilidad_Generar span').filter({ hasText: 'Generar' }).first().click();
    await expect(frame.locator('#swal2-content').first(), 'Ocurrió algun error').toHaveText(MENSAJE_PROCESO_FINALIZADO);
    await frame.locator('button').filter({ hasText: 'Aceptar' }).nth(1).click();
        await cerrarPestana360(page);
        await cerrarSesion360(page);
}
*/
test.describe('Herramientas-Importar/Exportar - Test Hgi360 Contable', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miContableConfig.pagina);
    });

    test('Prueba Importar/Exportar Contable - Test Hgi360 Standard', async ({ page }) => {
        await ejecutarPruebaImportarExportar(page, miContableConfig);
    });
});
