import { test } from '@playwright/test';
import { cerrarSesion360, ingresarAplicacion } from '../../../../../../Funciones/HelpersHgi360PW.js';
import { validarPantallaNomina360 } from '../../../../../../Funciones/HelpersPantallasNomina360PW.js';
import { testPosWebConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * POS > Movimientos > Herramientas > Toma Física por Fecha y Valor Neto Realizable. Revisado en vivo el 14-dic-2026 (empresa 8902, AutPos).
 * Prueba de humo: abre cada pantalla y valida sus controles. No carga, finaliza, importa ni genera deterioro.
 * Usa validarPantallaNomina360 (HelpersPantallasNomina360PW.js): abre cualquier módulo > opción del menú de tarjetas.
 */
const PANTALLAS = [
    {
        "modulo": "Movimientos",
        "opcion": "Toma Física por Fecha",
        "titulo": "Seleccione bodega, fecha y cantidad",
        "elementos": [
            "#TomaFisicaFecha_Bodega",
            "#TomaFisicaFecha_Fecha",
            "#BtnCargarTFF",
            "#BtnFinalizarTFF",
            "#gridTomaFisicaFecha"
        ]
    },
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

test.describe('Prueba Pantallas Herramientas Movimientos Pos - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPosWebConfig.pagina);
    });

    test('Prueba Pantallas Herramientas Movimientos Pos - Test Hgi360', async ({ page }) => {
        await ingresarAplicacion(page, testPosWebConfig);
        for (const pantalla of PANTALLAS) {
            await validarPantallaNomina360(page, pantalla);
        }
        await cerrarSesion360(page);
    });
});
