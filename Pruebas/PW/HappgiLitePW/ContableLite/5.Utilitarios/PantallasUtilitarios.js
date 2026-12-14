import {
    test,
    expect,
    ingresarAplicacion,
    cerrarSesion
} from '../../../../../Funciones/HelpersHappgiPW.js';
import { validarPantallaHappgi } from '../../../../../Funciones/HelpersPantallasHappgiPW.js';
import { testHappgiLiteContableConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Contable > Utilitarios > Generales (única opción del menú en 8901). Revisado en vivo el 14-dic-2026 (empresa 8901, AutContable).
 * Prueba de humo: valida controles sin error. No ejecuta utilidades.
 */

test.describe('Utilitarios Contable - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteContableConfig.pagina);
    });

    test('Utilitarios Generales - Test HappgiLite', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiLiteContableConfig);
        await validarPantallaHappgi(page, { modulo: 'Utilitarios', opcion: 'Generales', elementos: ['#TxtUtilidadesGenerales_Utilidad', '#BtnUtilidadesGenerales_Ejecutar'] });
        await cerrarSesion(page);
    });
});
