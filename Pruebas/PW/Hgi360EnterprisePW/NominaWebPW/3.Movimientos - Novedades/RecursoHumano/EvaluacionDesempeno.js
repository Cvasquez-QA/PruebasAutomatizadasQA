import { test, expect } from '@playwright/test';
import { cerrarSesion360, ingresarAplicacion } from '../../../../../../Funciones/HelpersHgi360PW.js';
import { validarPantallaNomina360, elegirEnLookupNomina360 } from '../../../../../../Funciones/HelpersPantallasNomina360PW.js';
import { testNominaConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Nómina > Movimientos > Recurso Humano > Evaluación Desempeño. Revisado en vivo el 14-dic-2026 (empresa 8902, AutNomina).
 * Prueba de humo: abre cada pantalla, valida sus controles principales y que no salga error. No ejecuta procesos ni genera archivos.
 */
const PANTALLAS = [
    {"modulo": "Movimientos", "opcion": "Evaluación Desempeño", "titulo": "Consulte, genere y califique", "elementos": ["#txtNomEvaluacionDesempeno_Empleado", "#txtNomEvaluacionDesempeno_Periodo", "#btnNomEvaluacionDesempeno_Consultar", "#gridNomEvaluacionDesempeno"]}
];

test.describe('Prueba Evaluacion Desempeno Nomina - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testNominaConfig.pagina);
    });

    test('Prueba Evaluacion Desempeno Nomina - Test Hgi360', async ({ page }) => {
        await ingresarAplicacion(page, testNominaConfig);
        for (const pantalla of PANTALLAS) {
            await validarPantallaNomina360(page, pantalla);
        }
        await cerrarSesion360(page);
    });
});
