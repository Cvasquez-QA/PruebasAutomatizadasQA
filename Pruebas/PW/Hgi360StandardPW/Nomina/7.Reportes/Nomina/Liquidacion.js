import { test, expect } from '@playwright/test';
import { ingresarAplicacion, cerrarSesion360, cerrarPestana360, abrirReportes360 } from '../../../../../../Funciones/HelpersHgi360PW.js';
import { testNomina8901Config } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Reportes > Liquidación (test.hgi360.com, AutNomina), igual que en NominaHgi360Legacy: genera cada
// plantilla del reporte y valida que el grid traiga datos.
const REPORTES = ['Novedades', 'Relacion de Pagos', 'Ausentismo', 'Liquidacion', 'Prenomina', 'Novedades Turno'];

const listaPlantillas = page => page.locator('[id$="_SlbListaPlantillas"]').filter({ visible: true });
const btnGenerar = page => page.locator('[id$="_BtnGenerar"]').filter({ visible: true });
const gridReporte = page => page.locator('[id$="_GridReportes"]').filter({ visible: true });

async function generarReporte(page, plantilla) {
    await abrirReportes360(page, 'Liquidación');
    const opcion = page.locator('.dx-overlay-content').filter({ visible: true }).locator('.dx-list-item')
        .filter({ hasText: new RegExp(`^\\s*${plantilla}\\s*$`, 'i') });
    await expect(listaPlantillas(page).first(), 'No cargó la lista de plantillas del reporte Liquidación').toBeAttached({ timeout: 20000 });
    await listaPlantillas(page).first().click();
    await expect(opcion.first(), `No existe la plantilla ${plantilla}`).toBeAttached({ timeout: 10000 });
    await opcion.nth(0).click();
    await page.waitForTimeout(1500);
    await btnGenerar(page).first().click();
    await expect(gridReporte(page).locator('tr.dx-data-row, tr.dx-group-row').first(), `El reporte ${plantilla} no está llenando el grid`).toBeAttached({ timeout: 30000 });
    await cerrarPestana360(page);
    await page.waitForTimeout(1500);
}

test.describe('Prueba Reportes Liquidacion Nomina - Test Hgi360 Standard', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testNomina8901Config.pagina);
    });

    test('Prueba Reportes Nomina - Liquidacion - Test Hgi360 Standard', async ({ page }) => {
        await ingresarAplicacion(page, testNomina8901Config);
        for (const reporte of REPORTES) {
            await generarReporte(page, reporte);
        }
        await cerrarSesion360(page);
    });
});
