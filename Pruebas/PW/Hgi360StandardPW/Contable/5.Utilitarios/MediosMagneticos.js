import { test, expect } from '@playwright/test';
import { abrirUtilitarios360, cerrarPestana360, cerrarSesion360, elegirEnLookup360, ingresarAplicacion } from '../../../../../Funciones/HelpersHgi360PW.js';
import { sinErrorContable360 } from '../../../../../Funciones/HelpersMaestrosContable360PW.js';
import { testContable8901Config } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Contable > Utilitarios > Medios Magnéticos (Definición y Generación). Grabado en vivo el 13-dic-2026 (empresa 8902).
 * Definición: elige el formato 1001 y valida versión y conceptos con cuentas.
 * Generación: valida formato, fechas y botones Cargar/Validar/Finalizar/Generar Xml. No se pulsa Cargar
 * para no reemplazar la información de medios que esté preparando otra persona.
 */
const FORMATO = '1001 - 1001 Pagos o abonos en cuenta y Retenciones practicadas';

async function probar(page) {
    // Definición
    await abrirUtilitarios360(page, 'Definición');
    await expect(page.locator('#MMDefinicionPage'), 'No cargó Definición de medios magnéticos').toBeVisible({ timeout: 20000 });
    await elegirEnLookup360(page, '#cboMMDefinicion_Formato', FORMATO);
    await expect(page.locator('#txtMMDefinicion_Version input.dx-texteditor-input'), 'El formato no trae versión').not.toHaveValue('', { timeout: 15000 });
    await expect(page.locator('#gridMMDefinicion_Detalle tr.dx-data-row').first(), 'El formato 1001 no trae conceptos').toBeVisible({ timeout: 15000 });
    await sinErrorContable360(page, 'Definición de medios');
    await cerrarPestana360(page);

    // Generación
    await abrirUtilitarios360(page, 'Generación');
    for (const id of ['#cboMMGeneracion_Formato', '#datMMGeneracion_FechaInicial', '#datMMGeneracion_FechaFinal', '#btnMMGeneracion_Consulta',
        '#btnMMGeneracion_Validar', '#btnMMGeneracion_Finalizar', '#gridMMGeneracion_Detalle', '#btnMMGeneracion_GenerarXml']) {
        await expect(page.locator(id).filter({ visible: true }).first(), `No se ve ${id} en Generación`).toBeVisible({ timeout: 20000 });
    }
    await cerrarPestana360(page);
}

test.describe('Prueba MEDIOS MAGNETICOS - Test Hgi360 Standard', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testContable8901Config.pagina);
    });

    test('Prueba MEDIOS MAGNETICOS Test Hgi360 contable - Test Hgi360 Standard', async ({ page }) => {
        await ingresarAplicacion(page, testContable8901Config);
        await probar(page);
        await cerrarSesion360(page);
    });
});
