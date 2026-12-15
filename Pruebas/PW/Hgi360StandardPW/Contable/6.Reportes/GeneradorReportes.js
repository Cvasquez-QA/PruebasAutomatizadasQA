import { test } from '@playwright/test';
import { cerrarSesion360, ingresarAplicacion } from '../../../../../Funciones/HelpersHgi360PW.js';
import { validarPantallaNomina360 } from '../../../../../Funciones/HelpersPantallasNomina360PW.js';
import { testContable8901Config } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Contable > Reportes > Generales > Generador de Reportes. Controles leídos en vivo el 14-dic-2026 (8901, AutContable). No genera el informe.
 * Prueba de humo (nueva, 14-dic-2026, HGI360 Standard 8901): abre cada pantalla, valida sus controles principales y que no salga error. No ejecuta procesos.
 */
const PANTALLAS = [
    {
        "modulo": "Reportes",
        "opcion": "Generador de Reportes",
        "titulo": "parámetros del informe financiero",
        "elementos": [
            "#cboIGen_Informe",
            "#cboIGen_Plantilla",
            "#rgIGen_TipoInforme"
        ]
    }
];

test.describe('Prueba Reportes Generador Contable - Test Hgi360 Standard', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testContable8901Config.pagina);
    });

    test('Prueba Reportes Generador Contable - Test Hgi360 Standard', async ({ page }) => {
        await ingresarAplicacion(page, testContable8901Config);
        for (const pantalla of PANTALLAS) {
            await validarPantallaNomina360(page, pantalla);
        }
        await cerrarSesion360(page);
    });
});
