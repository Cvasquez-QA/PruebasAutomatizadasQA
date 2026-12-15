import { test, expect } from '@playwright/test';
import { cerrarSesion360, ingresarAplicacion } from '../../../../../Funciones/HelpersHgi360PW.js';
import { validarPantallaNomina360, elegirEnLookupNomina360 } from '../../../../../Funciones/HelpersPantallasNomina360PW.js';
import { testNomina8901Config } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Nómina > Procesos > Prima de Servicios, Vacaciones, Liquidación Definitiva y Cesantías Anticipadas (sin ejecutar). En Standard 8901 no existe Procesos > Saldo Contable. Revisado en vivo el 14-dic-2026 (empresa 8902, AutNomina); portada a Standard 8901 el 14-dic-2026.
 * Prueba de humo: abre cada pantalla, valida sus controles principales y que no salga error. No ejecuta procesos ni genera archivos.
 */
const PANTALLAS = [
    {"modulo": "Procesos", "opcion": "Prima de Servicios", "titulo": "Liquide, cargue en nómina", "elementos": ["#TxtPrimaServicios_FechaPeriodoDesde", "#TxtPrimaServicios_Empleado", "#BtnPrimaServicios_Liquidar"]},
    {"modulo": "Procesos", "opcion": "Vacaciones", "titulo": "causación y liquidación de vacaciones", "elementos": ["#PnlGestionNomVacaciones", "#TxtVacacionesCon_FechaHastaPaso1"]},
    {"modulo": "Procesos", "opcion": "Liquidación Definitiva", "titulo": "liquidación definitiva de prestaciones", "elementos": ["#PnlGestionNomLiquidacionDefinitiva", "#TxtLiqDef_EmpleadoPaso1", "#BtnLiqDef_ConsultarPaso1"]},
    {"modulo": "Procesos", "opcion": "Cesantías Anticipadas", "titulo": "Calcule, grabe y cargue anticipos", "elementos": ["#TxtCesAnt_Empleado", "#TxtCesAnt_FechaCorte", "#BtnCesAnt_Calcular", "#gridCesantiasAnticipadasDetalle"]}
];

test.describe('Prueba Pantallas Procesos Nomina - Test Hgi360 Standard', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testNomina8901Config.pagina);
    });

    test('Prueba Pantallas Procesos Nomina - Test Hgi360 Standard', async ({ page }) => {
        await ingresarAplicacion(page, testNomina8901Config);
        for (const pantalla of PANTALLAS) {
            await validarPantallaNomina360(page, pantalla);
        }
        await cerrarSesion360(page);
    });
});
