import { test, expect } from '@playwright/test';
import { abrirMovimientos360, cerrarPestana360, cerrarSesion360, escribir, ingresarAplicacion } from '../../../../../../Funciones/HelpersHgi360PW.js';
import { sinErrorContable360 } from '../../../../../../Funciones/HelpersMaestrosContable360PW.js';
import { testContableConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Contable > Movimientos > Utilidades > Certificados. Grabado en vivo el 13-dic-2026 (empresa 8902).
 * Solo consulta: Tercero y Cuenta(s) en Todos, Consultar, valida que la lista traiga filas y que el buscador
 * filtre por la cuenta 11050501. No se usa Eliminar (borra certificados).
 */
const CUENTA = '11050501';
const filas = page => page.locator('#PnlGestionCertificados tr.dx-data-row').filter({ visible: true });

async function probar(page) {
    await abrirMovimientos360(page, 'Certificados');
    await expect(page.locator('#BtnConsultarCertificadosCon'), 'No cargó Certificados').toBeVisible({ timeout: 20000 });
    await page.locator('#BtnConsultarCertificadosCon').click();
    await expect(filas(page).first(), 'Certificados no trajo filas').toBeVisible({ timeout: 20000 });
    await sinErrorContable360(page, 'Consulta de certificados');

    await escribir(page.locator('#PnlGestionCertificados .dx-datagrid-search-panel input').filter({ visible: true }), CUENTA);
    await page.waitForTimeout(1500);
    await expect(filas(page).first(), `El buscador no encontró la cuenta ${CUENTA}`).toContainText(CUENTA, { timeout: 10000 });
    await cerrarPestana360(page);
}

test.describe('Prueba CERTIFICADOS - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testContableConfig.pagina);
    });

    test('Prueba CERTIFICADOS Test Hgi360 contable - Test Hgi360', async ({ page }) => {
        await ingresarAplicacion(page, testContableConfig);
        await probar(page);
        await cerrarSesion360(page);
    });
});
