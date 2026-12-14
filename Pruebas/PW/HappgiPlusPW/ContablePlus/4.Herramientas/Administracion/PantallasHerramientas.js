import {
    test,
    expect,
    ingresarAplicacion,
    cerrarSesion
} from '../../../../../../Funciones/HelpersHappgiPW.js';
import { validarPantallaHappgi } from '../../../../../../Funciones/HelpersPantallasHappgiPW.js';
import { testHappgiContableConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Contable > Herramientas > Previsualizar Formatos. Revisado en vivo el 14-dic-2026 (empresa 8902, AutContable).
 * Prueba de humo: valida controles sin error. No genera formatos.
 */

test.describe('Herramientas Contable - Test Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiContableConfig.pagina);
    });

    test('Herramientas Previsualizar Formatos - Test Happgi', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiContableConfig);
        await validarPantallaHappgi(page, { modulo: 'Herramientas', opcion: 'Previsualizar Formatos', elementos: ['#txtPrevisualizarFormatos_TipoFormato', '#txtPrevisualizarFormatos_Formato', '#BtnPrevisualizarFormatos_Limpiar', '#BtnPrevisualizarFormatos_Ver'] });
        await cerrarSesion(page);
    });
});
