import { test } from '@playwright/test';
import { llenarCampos } from '../../../../../../Funciones/HelpersMaestros360PW.js';
import { ingresarAplicacion, cerrarSesion360, cerrarPestana360 } from '../../../../../../Funciones/HelpersHgi360PW.js';
import { abrirPrestamos360, editarYEliminarPrestamo360 } from '../../../../../../Funciones/HelpersNomina360PW.js';
import { testNomina8901Config } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Movimientos > Prestamos - préstamo normal (test.hgi360.com, AutNomina), igual que en NominaHgi360Legacy:
// crea el préstamo, lo edita y lo borra.
const ID_EMPLEADO = '1000099598';
const CONCEPTO = '001';
const OBSERVACION = 'pruebaPrestamoNormal';
const EDITADO = { valor: '5000', cuota: '1', tasa: '20', observacion: 'prueba1' };

test.describe('Prueba Prestamo Normal Nomina - Test Hgi360 Standard', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testNomina8901Config.pagina);
    });

    test('Prueba Prestamo Normal CRUD - Test Hgi360 Standard', async ({ page }) => {
        await ingresarAplicacion(page, testNomina8901Config);
        await abrirPrestamos360(page, ID_EMPLEADO, CONCEPTO, [OBSERVACION, EDITADO.observacion]);

        await llenarCampos(page, [
            { id: 'txtValorNomMPrestamos', valor: '1000' },
            { id: 'txtCuotaNomMPrestamos', valor: '1' },
            { id: 'txtTasaNomMPrestamos', valor: '10' },
            { id: 'txtObservacionNomMPrestamos', valor: OBSERVACION }
        ]);
        await page.locator('#btnAceptarNomMPrestamos').filter({ visible: true }).first().click();
        await page.waitForTimeout(3000);
        await editarYEliminarPrestamo360(page, OBSERVACION, EDITADO);

        await cerrarPestana360(page);
        await cerrarSesion360(page);
    });
});
