import { test, expect } from '@playwright/test';
import { cerrarSesion360, ingresarAplicacion } from '../../../../../Funciones/HelpersHgi360PW.js';
import { validarPantallaNomina360, elegirEnLookupNomina360 } from '../../../../../Funciones/HelpersPantallasNomina360PW.js';
import { testNominaConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Nómina > Utilitarios > Generar Datos > Planilla Única (no consulta, liquida ni genera). Revisado en vivo el 14-dic-2026 (empresa 8902, AutNomina).
 * Prueba de humo: abre cada pantalla, valida sus controles principales y que no salga error. No ejecuta procesos ni genera archivos.
 */
const PANTALLAS = [
    {"modulo": "Utilitarios", "opcion": "Planilla Única", "titulo": "Consulte, cargue, liquide y genere", "elementos": ["#txt_lista_PlanillaUnica_Sucursal", "#lista_PlanillaUnica_Planilla", "#planillaUnica_BtnConsultar", "#planillaUnica_BtnGenerar"]}
];

test.describe('Prueba Planilla Unica Nomina - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testNominaConfig.pagina);
    });

    test('Prueba Planilla Unica Nomina - Test Hgi360', async ({ page }) => {
        await ingresarAplicacion(page, testNominaConfig);
        for (const pantalla of PANTALLAS) {
            await validarPantallaNomina360(page, pantalla);
        }
        await cerrarSesion360(page);
    });
});
