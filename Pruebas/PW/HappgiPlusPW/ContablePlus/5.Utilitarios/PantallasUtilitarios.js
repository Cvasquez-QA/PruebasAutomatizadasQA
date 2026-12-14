import {
    test,
    expect,
    ingresarAplicacion,
    cerrarSesion
} from '../../../../../Funciones/HelpersHappgiPW.js';
import { validarPantallaHappgi } from '../../../../../Funciones/HelpersPantallasHappgiPW.js';
import { testHappgiContableConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Contable > Utilitarios > Generales (única opción del menú en 8902). Revisado en vivo el 14-dic-2026 (empresa 8902, AutContable).
 * Prueba de humo: valida controles sin error. No ejecuta utilidades.
 */

test.describe('Utilitarios Contable - Test Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiContableConfig.pagina);
    });

    test('Utilitarios Generales - Test Happgi', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiContableConfig);
        await validarPantallaHappgi(page, { modulo: 'Utilitarios', opcion: 'Generales', elementos: ['#TxtUtilidadesGenerales_Utilidad', '#BtnUtilidadesGenerales_Ejecutar'] });
        await cerrarSesion(page);
    });
});
