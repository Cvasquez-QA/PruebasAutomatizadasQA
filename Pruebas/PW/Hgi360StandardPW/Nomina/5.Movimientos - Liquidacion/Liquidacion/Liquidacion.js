import { test, expect } from '@playwright/test';
import {
    ingresarAplicacion,
    cerrarSesion360,
    cerrarPestana360,
    abrirMovimientos360
} from '../../../../../../Funciones/HelpersHgi360PW.js';
import { elegirEnLista360 } from '../../../../../../Funciones/HelpersNomina360PW.js';
import { testNomina8901Config } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Movimientos > Liquidacion (test.hgi360.com, AutNomina), igual que en NominaHgi360Legacy:
// consulta la liquidación del empleado de prueba y valida que el grid traiga conceptos.
// Empleado que liquida 4.Procesos/LiquidacionDePeriodo.js (el idEmpleado de la configuración no existe en 8902)
const ID_EMPLEADO = '1000099598';
test.describe('Prueba Movimiento Liquidacion Nomina - Test Hgi360 Standard', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testNomina8901Config.pagina);
    });

    test('Prueba Movimiento Liquidacion - Test Hgi360 Standard', async ({ page }) => {
        const empleado = ID_EMPLEADO;
        await ingresarAplicacion(page, testNomina8901Config);
        await abrirMovimientos360(page, 'Liquidacion');
        await expect(page.locator('#TxtLiquidacionNom_Empleado').filter({ visible: true }).first(), 'No se abrió Movimientos > Liquidacion').toBeAttached({ timeout: 20000 });

        await elegirEnLista360(page, '#TxtLiquidacionNom_Empleado', empleado, empleado);
        await expect(page.locator('#gridLiquidacionEmpleado tr.dx-data-row').first(), `El empleado ${empleado} no tiene liquidación o la aplicación no la cargó`).toBeAttached({ timeout: 20000 });

        await cerrarPestana360(page);
        await cerrarSesion360(page);
    });
});
