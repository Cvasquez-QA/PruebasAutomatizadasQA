import { test, expect } from '@playwright/test';
import { cerrarSesion360, ingresarAplicacion } from '../../../../../../Funciones/HelpersHgi360PW.js';
import { validarPantallaNomina360, elegirEnLookupNomina360 } from '../../../../../../Funciones/HelpersPantallasNomina360PW.js';
import { testNomina8901Config } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Nómina > Movimientos > Novedades > Saldos (elige el empleado 1000099598). Revisado en vivo el 14-dic-2026 (empresa 8902, AutNomina).
 * Prueba de humo: abre cada pantalla, valida sus controles principales y que no salga error. No ejecuta procesos ni genera archivos.
 */
const PANTALLAS = [
    {"modulo": "Movimientos", "opcion": "Saldos", "titulo": "Consulta y ajuste de saldos", "elementos": ["#lkpEmpleadoNomMSaldos", "#gridNomMSaldos"], despues: async page => {
        // Empleado con préstamos de prueba (el mismo de Movimientos > Prestamos)
        await elegirEnLookupNomina360(page, '#lkpEmpleadoNomMSaldos', '1000099598', '1000099598');
        await expect(page.locator('#gridNomMSaldos').filter({ visible: true }).first()).not.toContainText('Seleccione un empleado', { timeout: 15000 });
    }}
];

test.describe('Prueba Saldos Nomina - Test Hgi360 Standard', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testNomina8901Config.pagina);
    });

    test('Prueba Saldos Nomina - Test Hgi360 Standard', async ({ page }) => {
        await ingresarAplicacion(page, testNomina8901Config);
        for (const pantalla of PANTALLAS) {
            await validarPantallaNomina360(page, pantalla);
        }
        await cerrarSesion360(page);
    });
});
