import { test, expect } from '@playwright/test';
import {
    ingresarAplicacion,
    cerrarSesion360,
    cerrarPestana360,
    abrirProcesos360,
    elegirEnLookup360
} from '../../../../../Funciones/HelpersHgi360PW.js';
import { elegirRegistro360, validarAviso360 } from '../../../../../Funciones/HelpersNomina360PW.js';
import { testNomina8901Config } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Procesos > Liquidación de Periodo (test.hgi360.com, AutNomina), igual que en NominaHgi360Legacy:
// liquida el periodo actual para el empleado de prueba y valida "Proceso Finalizado".
const BANCO = 'BANCOLOMBIA';
const FORMA_PAGO = 'Transferencia';
const ID_EMPLEADO = '1000099598';

test.describe('Prueba Proceso Liquidacion de Periodo Nomina - Test Hgi360 Standard', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testNomina8901Config.pagina);
    });

    test('Prueba Proceso Liquidacion de Periodo - Test Hgi360 Standard', async ({ page }) => {
        await ingresarAplicacion(page, testNomina8901Config);
        await abrirProcesos360(page, 'Liquidación de Periodo');
        await expect(page.locator('#txtMaestroLiquidarPeriodo_Banco').filter({ visible: true }).first(), 'No se abrió Procesos > Liquidación de Periodo').toBeAttached({ timeout: 20000 });

        await elegirEnLookup360(page, '#txtMaestroLiquidarPeriodo_Banco', BANCO, BANCO);
        await elegirEnLookup360(page, '#txtMaestroLiquidarPeriodo_FormaDePago', FORMA_PAGO);
        await elegirRegistro360(page, '#txtMaestroLiquidarPeriodo_Empleado', ID_EMPLEADO);

        await page.locator('#BtnLiquidarPeriodo').filter({ visible: true }).first().click();
        // "Liquidando periodo..." tarda más de un minuto en test.hgi360.com
        await validarAviso360(page, /proceso finalizado/i, 'No se realizó la liquidación del periodo correctamente', 240000);

        await cerrarPestana360(page);
        await cerrarSesion360(page);
    });
});
