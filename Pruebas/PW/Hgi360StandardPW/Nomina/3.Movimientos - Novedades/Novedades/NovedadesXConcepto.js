import { test, expect } from '@playwright/test';
import {
    ingresarAplicacion,
    cerrarSesion360,
    cerrarPestana360,
    abrirMovimientos360,
    elegirEnLookup360,
    existe
} from '../../../../../../Funciones/HelpersHgi360PW.js';
import {
    elegirEnLista360,
    llenarNovedad360,
    guardarNovedad360,
    filaNovedad360,
    eliminarNovedadSeleccionada360,
    eliminarNovedadSiExiste360
} from '../../../../../../Funciones/HelpersNomina360PW.js';
import { testNomina8901Config } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Movimientos > Novedades por Concepto (test.hgi360.com, AutNomina), igual que en NominaHgi360Legacy:
// crea la novedad del concepto para el empleado ("Del Periodo" y "General") y la borra con "Eliminar seleccionados".
// En la empresa 8902 no existe "Hora extra nocturna": se usa "002 - Horas Extras Diurnas".
const ID_EMPLEADO = '1000099598';
const GRID = 'gridNovedadesConceptos';
const DATOS = {
    fechaInicial: '2026-01-01',
    contrato: '1',
    documento: '987124',
    cantidad: '1',
    valor: '5000',
    sistema: '1',
    horasW: '5',
    acu: '1',
    observacion: 'PRUEBA NOVEDAD CONCEPTO'
};

async function probarNovedadConcepto(page, tipo, concepto, filtroConcepto) {
    await ingresarAplicacion(page, testNomina8901Config);
    await abrirMovimientos360(page, 'Novedades por Concepto');
    await expect(page.locator('#RBNovedadesConceptosTipo').filter({ visible: true }).first(), 'No se abrió Movimientos > Novedades por Concepto').toBeAttached({ timeout: 20000 });

    await page.locator('#RBNovedadesConceptosTipo .dx-radiobutton').filter({ hasText: tipo }).filter({ visible: true }).first().click();
    await elegirEnLookup360(page, '#TxtNovedadesC_Conceptos', concepto, filtroConcepto);
    await eliminarNovedadSiExiste360(page, GRID, DATOS.documento);

    await page.locator(`#${GRID} [aria-label="Nuevo"]`).filter({ visible: true }).first().click();
    await elegirEnLista360(page, '#TxtNovedadesConceptos_Empleado', ID_EMPLEADO, ID_EMPLEADO);
    await llenarNovedad360(page, 'txtNovedades_Conceptos_', DATOS);
    await guardarNovedad360(page, 'BtnGuardarNovedadConcepto');

    const cancelar = page.locator('#BtnCancelarNovedadConcepto').filter({ visible: true });
    if (await existe(cancelar)) {
        await cancelar.first().click();
    }
    await expect(filaNovedad360(page, GRID, DATOS.documento).first(), `No aparece en el grid la novedad ${tipo} creada`).toBeAttached({ timeout: 20000 });
    await eliminarNovedadSeleccionada360(page, GRID, DATOS.documento);

    await cerrarPestana360(page);
    await cerrarSesion360(page);
}

test.describe('Prueba Movimientos Novedades por Concepto Nomina - Test Hgi360 Standard', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testNomina8901Config.pagina);
    });

    test('Prueba Novedades Concepto x Periodo - Test Hgi360 Standard', async ({ page }) => {
        await probarNovedadConcepto(page, 'Del Periodo', '002 - Horas Extras Diurnas', 'Horas Extras');
    });

    test('Prueba Novedades x Concepto General - Test Hgi360 Standard', async ({ page }) => {
        await probarNovedadConcepto(page, 'General', '001 - Salario Basico', 'Salario');
    });
});
