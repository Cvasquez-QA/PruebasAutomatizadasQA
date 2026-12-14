import { test, expect } from '@playwright/test';
import { cerrarPestana360, cerrarSesion360, ingresarAplicacion } from '../../../../../Funciones/HelpersHgi360PW.js';
import { abrirOpcionContable360, sinErrorContable360 } from '../../../../../Funciones/HelpersMaestrosContable360PW.js';
import { testContableConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Contable > Recepción DIAN > Documentos Electrónicos > Adquiriente. Grabado en vivo el 13-dic-2026 (empresa 8902).
 * Gestionar: valida los 3 pasos (Carga de Datos, Asignación Modelo Contable, Generación Documentos Contables) y que
 * la grilla de documentos recibidos tenga filas. Consultar Gestionados: consulta el mes actual sin error.
 * No se contabiliza ni se marca nada como gestionado.
 */
async function probar(page) {
    await abrirOpcionContable360(page, 'Recepción DIAN', 'Adquiriente');
    for (const paso of ['#rd_adquiriente_step1_title', '#rd_adquiriente_step2_title', '#rd_adquiriente_step3_title']) {
        await expect(page.locator(paso), `No se ve el paso ${paso}`).toBeVisible({ timeout: 20000 });
    }
    await expect(page.locator('#gridRecepcionDIAN tr.dx-data-row').first(), 'No hay documentos recibidos').toBeAttached({ timeout: 20000 });

    await page.locator('#id_tab_recepcion_consultar_link').click();
    await expect(page.locator('#Date_Inicial_RecepcionDIAN'), 'No abrió Consultar Gestionados').toBeVisible({ timeout: 10000 });
    await page.locator('#btnConsultarPorFechasRecepcionDIAN_btn').click();
    await page.waitForTimeout(3000);
    await sinErrorContable360(page, 'Consultar Gestionados');
    await expect(page.locator('#gridConsultaRecepcionDIAN')).toBeVisible();
    await cerrarPestana360(page);
}

test.describe('Prueba ADQUIRIENTE - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testContableConfig.pagina);
    });

    test('Prueba ADQUIRIENTE Test Hgi360 contable - Test Hgi360', async ({ page }) => {
        await ingresarAplicacion(page, testContableConfig);
        await probar(page);
        await cerrarSesion360(page);
    });
});
