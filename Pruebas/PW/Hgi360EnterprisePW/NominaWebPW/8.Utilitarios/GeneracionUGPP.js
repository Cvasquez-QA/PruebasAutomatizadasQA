import { test, expect } from '@playwright/test';
import { ingresarAplicacion, cerrarSesion360, cerrarPestana360, abrirUtilitarios360 } from '../../../../../Funciones/HelpersHgi360PW.js';
import { testNominaConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Utilitarios > Generación UGPP (test.hgi360.com, AutNomina), igual que en NominaHgi360Legacy:
// carga salarios y compensaciones; Generar aún no está disponible en la aplicación y se valida el aviso.
const NO_DISPONIBLE = /a[uú]n no est[aá] disponible/i;

const aviso = (page, texto) => page.locator('.erp-toast, .swal2-popup').filter({ visible: true }).filter({ hasText: texto });
const filasVisibles = page => page.locator('tr.dx-data-row').filter({ visible: true });

async function cargarYGenerar(page, seccion, cargar, generar) {
    await page.locator(`#${cargar}`).filter({ visible: true }).first().click();
    await expect(filasVisibles(page).first(), `La grilla de ${seccion} no trae información`).toBeAttached({ timeout: 30000 });
    await page.locator(`#${generar}`).filter({ visible: true }).first().click();
    await expect(aviso(page, NO_DISPONIBLE).first(), `No se mostró el mensaje de Generar ${seccion} no disponible`).toBeAttached({ timeout: 10000 });
    await expect(aviso(page, NO_DISPONIBLE), `El aviso de Generar ${seccion} no se cerró`).toHaveCount(0, { timeout: 20000 });
}

test.describe('Prueba Generacion UGPP Nomina - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testNominaConfig.pagina);
    });

    test('Prueba Generacion UGPP - Test Hgi360', async ({ page }) => {
        await ingresarAplicacion(page, testNominaConfig);
        await abrirUtilitarios360(page, 'Generación UGPP');
        await expect(page.locator('#BtnNomGeneracionUGPP_CargarSalarios').filter({ visible: true }).first(), 'No se abrió Utilitarios > Generación UGPP').toBeAttached({ timeout: 20000 });

        await cargarYGenerar(page, 'Salarios', 'BtnNomGeneracionUGPP_CargarSalarios', 'BtnNomGeneracionUGPP_GenerarSalarios');
        await page.locator('[data-testid="nom-generacion-ugpp-tab-compensaciones"], [role="tab"]').filter({ hasText: 'Compensaciones' }).filter({ visible: true }).nth(0).click();
        await page.waitForTimeout(1500);
        await cargarYGenerar(page, 'Compensaciones', 'BtnNomGeneracionUGPP_CargarCompensaciones', 'BtnNomGeneracionUGPP_GenerarCompensaciones');

        await cerrarPestana360(page);
        await cerrarSesion360(page);
    });
});
