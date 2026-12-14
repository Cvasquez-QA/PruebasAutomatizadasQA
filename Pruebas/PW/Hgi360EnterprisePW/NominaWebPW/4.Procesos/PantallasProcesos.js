import { test, expect } from '@playwright/test';
import { cerrarSesion360, ingresarAplicacion } from '../../../../../Funciones/HelpersHgi360PW.js';
import { validarPantallaNomina360, elegirEnLookupNomina360 } from '../../../../../Funciones/HelpersPantallasNomina360PW.js';
import { testNominaConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Nómina > Procesos > Prima de Servicios, Vacaciones, Liquidación Definitiva, Cesantías Anticipadas y Saldo Contable (sin ejecutar). Revisado en vivo el 14-dic-2026 (empresa 8902, AutNomina).
 * Prueba de humo: abre cada pantalla, valida sus controles principales y que no salga error. No ejecuta procesos ni genera archivos.
 */
const PANTALLAS = [
    {"modulo": "Procesos", "opcion": "Prima de Servicios", "titulo": "Liquide, cargue en nómina", "elementos": ["#TxtPrimaServicios_FechaPeriodoDesde", "#TxtPrimaServicios_Empleado", "#BtnPrimaServicios_Liquidar"]},
    {"modulo": "Procesos", "opcion": "Vacaciones", "titulo": "causación y liquidación de vacaciones", "elementos": ["#PnlGestionNomVacaciones", "#TxtVacacionesCon_FechaHastaPaso1"]},
    {"modulo": "Procesos", "opcion": "Liquidación Definitiva", "titulo": "liquidación definitiva de prestaciones", "elementos": ["#PnlGestionNomLiquidacionDefinitiva", "#TxtLiqDef_EmpleadoPaso1", "#BtnLiqDef_ConsultarPaso1"]},
    {"modulo": "Procesos", "opcion": "Cesantías Anticipadas", "titulo": "Calcule, grabe y cargue anticipos", "elementos": ["#TxtCesAnt_Empleado", "#TxtCesAnt_FechaCorte", "#BtnCesAnt_Calcular", "#gridCesantiasAnticipadasDetalle"]},
    {"modulo": "Procesos", "opcion": "Saldo Contable", "titulo": "Cargue los saldos contables", "elementos": ["#TxtSaldoContable_Cuenta", "#TxtSaldoContable_Empleado", "#BtnSaldoContable_Cargar", "#gridSaldoContable"]}
];

test.describe('Prueba Pantallas Procesos Nomina - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testNominaConfig.pagina);
    });

    test('Prueba Pantallas Procesos Nomina - Test Hgi360', async ({ page }) => {
        await ingresarAplicacion(page, testNominaConfig);
        for (const pantalla of PANTALLAS) {
            await validarPantallaNomina360(page, pantalla);
        }
        await cerrarSesion360(page);
    });
});
