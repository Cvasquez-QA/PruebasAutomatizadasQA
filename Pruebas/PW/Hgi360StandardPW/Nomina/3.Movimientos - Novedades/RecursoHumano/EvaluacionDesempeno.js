import { test, expect } from '@playwright/test';
import { cerrarSesion360, ingresarAplicacion } from '../../../../../../Funciones/HelpersHgi360PW.js';
import { validarPantallaNomina360, elegirEnLookupNomina360 } from '../../../../../../Funciones/HelpersPantallasNomina360PW.js';
import { testNomina8901Config } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Nómina > Movimientos > Recurso Humano > Evaluación Desempeño. Revisado en vivo el 14-dic-2026 (empresa 8902, AutNomina).
 * Prueba de humo: abre cada pantalla, valida sus controles principales y que no salga error. No ejecuta procesos ni genera archivos.
 */
const PANTALLAS = [
    {"modulo": "Movimientos", "opcion": "Evaluación Desempeño", "titulo": "Consulte, genere y califique", "elementos": ["#txtNomEvaluacionDesempeno_Empleado", "#txtNomEvaluacionDesempeno_Periodo", "#btnNomEvaluacionDesempeno_Consultar", "#gridNomEvaluacionDesempeno"]}
];

test.describe('Prueba Evaluacion Desempeno Nomina - Test Hgi360 Standard', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testNomina8901Config.pagina);
    });

    test('Prueba Evaluacion Desempeno Nomina - Test Hgi360 Standard', async ({ page }) => {
        await ingresarAplicacion(page, testNomina8901Config);
        for (const pantalla of PANTALLAS) {
            await validarPantallaNomina360(page, pantalla);
        }
        await cerrarSesion360(page);
    });
});
