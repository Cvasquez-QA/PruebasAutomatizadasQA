import { test, expect } from '@playwright/test';
import { ingresarAplicacion, cerrarSesion360, cerrarPestana360, abrirHerramientas360, textoExacto } from '../../../../../../Funciones/HelpersHgi360PW.js';
import { testNominaConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Herramientas > Cesantías (test.hgi360.com, AutNomina), igual que en NominaHgi360Legacy: valida el
// formulario de la interfaz (fondo, formatos, columnas y totalizadores del grid) y pulsa Generar.
const COLUMNAS_GRID = ['Empleado', 'Nombre', 'Documento', 'Tipo ID', 'Días', 'Salario', 'Cesantías', 'Pago'];
const FORMATOS = ['Aportes En Línea', 'ARUS'];

const grid = page => page.locator('#gridNomHCesantias');

test.describe('Prueba Interfaz Cesantias Nomina - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testNominaConfig.pagina);
    });

    test('Prueba Interfaz Cesantias - Test Hgi360', async ({ page }) => {
        await ingresarAplicacion(page, testNominaConfig);
        await abrirHerramientas360(page, 'Cesantías');

        await expect(page.locator('#txtNomHCesantias_Fondo').filter({ visible: true }).first(), 'No se abrió Herramientas > Cesantías').toBeAttached({ timeout: 20000 });
        await page.locator('#txtNomHCesantias_Fondo .dx-lookup-field').first().click();
        await expect(page.locator('.dx-overlay-content').filter({ visible: true }).locator('.dx-list-item').first(), 'La lista de fondos no trae opciones').toBeAttached({ timeout: 10000 });
        await page.keyboard.press('Escape');

        for (const formato of FORMATOS) {
            await expect(page.locator('#rgNomHCesantias_Formato .dx-radiobutton').filter({ hasText: formato }).first(), `No se visualiza el formato ${formato}`).toBeVisible();
        }
        for (const columna of COLUMNAS_GRID) {
            await expect(grid(page).locator('.dx-datagrid-headers td').filter({ hasText: textoExacto(columna) }).first(), `No se visualiza la columna ${columna}`).toBeAttached();
        }
        await expect.poll(() => grid(page).locator('.dx-datagrid-summary-item').count(), { message: 'No se visualizan los totalizadores del grid' }).toBeGreaterThanOrEqual(2);
        await page.locator('#btnNomHCesantias_Generar').filter({ visible: true }).first().click();
        await page.waitForTimeout(2000);
        await expect(page.locator('.erp-toast[data-type="error"]').filter({ visible: true }), 'La aplicación mostró un error al generar la interfaz de cesantías').toHaveCount(0);

        await cerrarPestana360(page);
        await cerrarSesion360(page);
    });
});
