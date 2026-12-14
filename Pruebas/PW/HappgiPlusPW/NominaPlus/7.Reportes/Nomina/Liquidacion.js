import { miHappgiNominaConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiNominaConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import {
    test,
    expect,
    abrirReportes,
    cerrarPestana,
    cerrarSesion,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi
} from '../../../../../../Funciones/HelpersHappgiPW.js';

// Plantillas de Reportes > Liquidación en 8902 (revisado en vivo el 14-dic-2026): solo existen Liquidacion y Prenomina.
// Novedades, Relacion de Pagos, Ausentismo y Novedades Turno ya no aparecen en la lista.
const REPORTES_LIQUIDACION = ['Liquidacion', 'Prenomina'];
const GRID_SIN_DATOS = page => page.locator('.dx-datagrid-rowsview.dx-datagrid-nowrap.dx-empty .dx-datagrid-nodata');

const generarReporteLiquidacion = async (page, nombreReporte) => {
    await abrirReportes(page, 'LIQUIDACIÓN');

    await page
        .locator('div')
        .filter({
            hasText: 'Seleccione un reporte'
        })
        .nth(19)
        .click();

    await page
        .locator('[data-bind="dxControlsDescendantBindings: true"] div')
        .filter({
            hasText: nombreReporte
        })
        .nth(10)
        .click();

    await page
        .locator('.dx-button-text')
        .filter({
            hasText: 'Generar'
        })
        .first()
        .click();

    await page.waitForTimeout(2000);

    await expect(GRID_SIN_DATOS(page), `El reporte ${nombreReporte} no está llenando el grid`).toHaveCount(0);

    await cerrarPestana(page);
    await page.waitForTimeout(2000);
};

const probarReportesLiquidacion = async (page, config, ingresar) => {
    await ingresar(page, config);

    for (const reporte of REPORTES_LIQUIDACION) {
        await generarReporteLiquidacion(page, reporte);
    }

    await cerrarSesion(page);
};

test.describe('Prueba Reportes Liquidacion Nomina - Mi Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiNominaConfig.pagina);
    });

    test('Mi Happgi - Prueba Reportes Nomina - Liquidacion', async ({ page }) => {
        await probarReportesLiquidacion(page, miHappgiNominaConfig, ingresarAplicacionMiHappgi);
    });
});

test.describe('Prueba Reportes Liquidacion Nomina - Test Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiNominaConfig.pagina);
    });

    test('Test Happgi - Prueba Reportes Nomina - Liquidacion', async ({ page }) => {
        await probarReportesLiquidacion(page, testHappgiNominaConfig, ingresarAplicacion);
    });
});
