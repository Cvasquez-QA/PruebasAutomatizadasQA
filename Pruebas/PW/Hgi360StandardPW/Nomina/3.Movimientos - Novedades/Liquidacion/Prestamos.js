import { test, expect } from '@playwright/test';
import { llenarCampos } from '../../../../../../Funciones/HelpersMaestros360PW.js';
import { ingresarAplicacion, cerrarSesion360, cerrarPestana360 } from '../../../../../../Funciones/HelpersHgi360PW.js';
import { abrirPrestamos360, editarYEliminarPrestamo360 } from '../../../../../../Funciones/HelpersNomina360PW.js';
import { testNomina8901Config } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Movimientos > Prestamos - préstamo financiado (test.hgi360.com, AutNomina), igual que en NominaHgi360Legacy:
// calcula y adiciona el préstamo financiado, lo edita y lo borra.
const ID_EMPLEADO = '1000099598';
const CONCEPTO = '001';
const OBSERVACION = 'obs1';
const EDITADO = { valor: '5000', cuota: '1', tasa: '20', observacion: 'prueba1' };

test.describe('Prueba Prestamo Financiado Nomina - Test Hgi360 Standard', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testNomina8901Config.pagina);
    });

    test('Prueba Prestamo Financiado CRUD - Test Hgi360 Standard', async ({ page }) => {
        await ingresarAplicacion(page, testNomina8901Config);
        await abrirPrestamos360(page, ID_EMPLEADO, CONCEPTO, [OBSERVACION, EDITADO.observacion]);

        await page.locator('#SwitchNomMPrestamos_Tipo').filter({ visible: true }).first().click();
        await expect(page.locator('#txtValorFinanciacionNomMPrestamos').filter({ visible: true }).first(), 'No se activó el préstamo financiado').toBeAttached({ timeout: 10000 });
        await llenarCampos(page, [
            { id: 'txtValorFinanciacionNomMPrestamos', valor: '2000' },
            { id: 'txtMesesNomMPrestamos', valor: '2' },
            { id: 'txtInteresFinanciacionNomMPrestamos', valor: '10' },
            { id: 'txtValorMesNomMPrestamos', valor: '2' },
            { id: 'txtObservacionFinNomMPrestamos', valor: OBSERVACION }
        ]);
        await page.locator('#btnCalcularNomMPrestamos').filter({ visible: true }).first().click();
        await page.waitForTimeout(2000);
        await page.locator('#btnAdicionarFinNomMPrestamos').filter({ visible: true }).first().click();
        await page.waitForTimeout(3000);
        await editarYEliminarPrestamo360(page, OBSERVACION, EDITADO);

        await cerrarPestana360(page);
        await cerrarSesion360(page);
    });
});
