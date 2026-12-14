import { test } from '@playwright/test';
import { cerrarSesion360, ingresarAplicacion } from '../../../../../../Funciones/HelpersHgi360PW.js';
import { validarPantallaNomina360 } from '../../../../../../Funciones/HelpersPantallasNomina360PW.js';
import { testGourmetConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * POS Gourmet > Movimientos > Herramientas > Valor Neto Realizable (Gourmet no tiene Toma Física por Fecha). Revisado en vivo el 14-dic-2026 (empresa 8902, AutGourmet).
 * Prueba de humo: abre cada pantalla y valida sus controles. No carga ni genera deterioro.
 * Usa validarPantallaNomina360 (HelpersPantallasNomina360PW.js): abre cualquier módulo > opción del menú de tarjetas.
 */
const PANTALLAS = [
    {
        "modulo": "Movimientos",
        "opcion": "Valor Neto Realizable",
        "titulo": "Cargue el valor neto realizable",
        "elementos": [
            "#ValorNetoR_Bodega",
            "#BtnCargarVNR",
            "#gridValorNetoR",
            "#BtnGeneraDeterioroVNR"
        ]
    }
];

test.describe('Prueba Pantallas Herramientas Movimientos Gourmet - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testGourmetConfig.pagina);
    });

    test('Prueba Pantallas Herramientas Movimientos Gourmet - Test Hgi360', async ({ page }) => {
        await ingresarAplicacion(page, testGourmetConfig);
        for (const pantalla of PANTALLAS) {
            await validarPantallaNomina360(page, pantalla);
        }
        await cerrarSesion360(page);
    });
});
