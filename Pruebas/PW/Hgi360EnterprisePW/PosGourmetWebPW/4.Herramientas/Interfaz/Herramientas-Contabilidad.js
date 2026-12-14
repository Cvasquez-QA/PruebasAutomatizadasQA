import { test } from '@playwright/test';
import { cerrarSesion360, ingresarAplicacion } from '../../../../../../Funciones/HelpersHgi360PW.js';
import { validarPantallaNomina360 } from '../../../../../../Funciones/HelpersPantallasNomina360PW.js';
import { testGourmetConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * POS Gourmet > Herramientas > Interfaz > Contabilidad. Revisado en vivo el 14-dic-2026 (empresa 8902, AutGourmet).
 * Prueba de humo: abre la pantalla y valida Transacción, Grupo y Generar. No genera la contabilización.
 * Usa validarPantallaNomina360 (HelpersPantallasNomina360PW.js): abre cualquier módulo > opción del menú de tarjetas.
 */
const PANTALLAS = [
    {
        "modulo": "Herramientas",
        "opcion": "Contabilidad",
        "titulo": "Genere la información a la contabilidad",
        "elementos": [
            "#TxtContabilidad_Transaccion",
            "#txtContabilidad_Grupo",
            "#BtnContabilidad_Generar"
        ]
    }
];

test.describe('Prueba Interfaz Contabilidad Gourmet - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testGourmetConfig.pagina);
    });

    test('Prueba Interfaz Contabilidad Gourmet - Test Hgi360', async ({ page }) => {
        await ingresarAplicacion(page, testGourmetConfig);
        for (const pantalla of PANTALLAS) {
            await validarPantallaNomina360(page, pantalla);
        }
        await cerrarSesion360(page);
    });
});
