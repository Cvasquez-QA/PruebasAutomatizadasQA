import { test } from '@playwright/test';
import { cerrarSesion360, ingresarAplicacion } from '../../../../../../Funciones/HelpersHgi360PW.js';
import { validarPantallaNomina360 } from '../../../../../../Funciones/HelpersPantallasNomina360PW.js';
import { testPosWebConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * POS > Maestros > Productos y/o Servicios > Ensamble. Revisado en vivo el 14-dic-2026 (empresa 8902, AutPos).
 * Prueba de humo: abre la lista de ensambles (producto padre y componentes) y valida que cargue con filas. No crea ensambles porque dependen de productos y componentes reales.
 * Usa validarPantallaNomina360 (HelpersPantallasNomina360PW.js): abre cualquier módulo > opción del menú de tarjetas.
 */
const PANTALLAS = [
    {
        "modulo": "Maestros",
        "opcion": "Ensamble",
        "titulo": "Producto Padre",
        "elementos": [
            "#PnlGridEnsambleConsulta",
            "#gridEnsambleConsulta tr.dx-data-row",
            "#BtnNuevoEnsamble"
        ]
    }
];

test.describe('Prueba Ensamble Pos - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPosWebConfig.pagina);
    });

    test('Prueba Ensamble Pos - Test Hgi360', async ({ page }) => {
        await ingresarAplicacion(page, testPosWebConfig);
        for (const pantalla of PANTALLAS) {
            await validarPantallaNomina360(page, pantalla);
        }
        await cerrarSesion360(page);
    });
});
