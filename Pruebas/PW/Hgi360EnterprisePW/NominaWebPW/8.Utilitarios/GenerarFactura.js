import { test, expect } from '@playwright/test';
import { ingresarAplicacion, cerrarSesion360, cerrarPestana360, abrirUtilitarios360 } from '../../../../../Funciones/HelpersHgi360PW.js';
import { testNominaConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Utilitarios > Generar Factura (test.hgi360.com, AutNomina), igual que en NominaHgi360Legacy:
// abre y cierra cada lista, y valida "Proceso Terminado" en Cargar Empleados y Novedades Factura.
const LISTAS = [
    'TxtNomGenFact_Puesto',
    'TxtNomGenFact_Sucursal',
    'TxtNomGenFact_CCosto',
    'TxtNomGenFact_SubCCosto',
    'TxtNomGenFact_Empleado',
    'TxtNomGenFact_ProductoSegSocial',
    'TxtNomGenFact_ProductoPresSocial',
    'TxtNomGenFact_ProductoAdministracion'
];
const TERMINADO = /proceso terminado/i;

const aviso = (page, texto) => page.locator('.erp-toast, .swal2-popup').filter({ visible: true }).filter({ hasText: texto });

test.describe('Prueba Generar Factura Nomina - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testNominaConfig.pagina);
    });

    test('Prueba Generar Factura - Test Hgi360', async ({ page }) => {
        await ingresarAplicacion(page, testNominaConfig);
        await abrirUtilitarios360(page, 'Generar Factura');
        await expect(page.locator('#BtnNomGenFact_CargarEmpleados').filter({ visible: true }).first(), 'No se abrió Utilitarios > Generar Factura').toBeAttached({ timeout: 20000 });

        for (const lista of LISTAS) {
            await page.locator(`#${lista} .dx-lookup-field`).first().click();
            await expect(page.locator('.dx-overlay-content').filter({ visible: true }).locator('.dx-list-item, .dx-empty-message').first(), `No se abrió la lista ${lista}`).toBeAttached({ timeout: 10000 });
            await page.keyboard.press('Escape');
            await page.waitForTimeout(500);
        }

        await page.locator('#BtnNomGenFact_CargarEmpleados').filter({ visible: true }).first().click();
        await expect(aviso(page, TERMINADO).first(), 'No se mostró el mensaje de éxito al cargar empleados').toBeAttached({ timeout: 30000 });
        await expect(aviso(page, TERMINADO), 'El aviso de Cargar Empleados no se cerró').toHaveCount(0, { timeout: 20000 });
        await page.locator('#BtnNomGenFact_NovedadesFactura').filter({ visible: true }).first().click();
        await expect(aviso(page, TERMINADO).first(), 'No se mostró el mensaje de éxito al generar novedades').toBeAttached({ timeout: 30000 });

        await cerrarPestana360(page);
        await cerrarSesion360(page);
    });
});
