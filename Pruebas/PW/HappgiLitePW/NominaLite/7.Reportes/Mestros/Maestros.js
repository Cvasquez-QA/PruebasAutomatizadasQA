import { miHappgiNominaConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import { testHappgiLiteNominaConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';
import {
    test,
    expect,
    abrirReportes,
    cerrarPestana,
    cerrarSesion,
    ingresarAplicacion,
    ingresarAplicacionMiHappgi
} from '../../../../../../Funciones/HelpersHappgiPW.js';

const REPORTES_MAESTROS = ['Empleados', 'Conceptos'];
const FILAS_REPORTE = page => page.locator('[class^="dx-row dx-data-row dx-row-lines dx-column-lines im"] td');

const generarReporteMaestro = async (page, nombreReporte) => {
    await abrirReportes(page, 'MAESTROS');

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

    await expect(FILAS_REPORTE(page).first(), `El reporte ${nombreReporte} no contiene registros`).toBeAttached();

    await cerrarPestana(page);
    await page.waitForTimeout(2000);
};

const probarReportesMaestros = async (page, config, ingresar) => {
    await ingresar(page, config);

    for (const reporte of REPORTES_MAESTROS) {
        await generarReporteMaestro(page, reporte);
    }

    await cerrarSesion(page);
};

test.describe('Prueba Reportes Happgi Nomina - Mi Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(miHappgiNominaConfig.pagina);
    });

    test('Mi Happgi - Prueba Reportes Nomina - Empleados y Conceptos', async ({ page }) => {
        await probarReportesMaestros(page, miHappgiNominaConfig, ingresarAplicacionMiHappgi);
    });
});

test.describe('Prueba Reportes Happgi Nomina - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteNominaConfig.pagina);
    });

    test('Test HappgiLite - Prueba Reportes Nomina - Empleados y Conceptos', async ({ page }) => {
        await probarReportesMaestros(page, testHappgiLiteNominaConfig, ingresarAplicacion);
    });
});
