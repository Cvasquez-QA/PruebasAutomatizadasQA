import {
    test,
    expect,
    ingresarAplicacion,
    cerrarSesion
} from '../../../../../../Funciones/HelpersHappgiPW.js';
import { validarPantallaHappgi } from '../../../../../../Funciones/HelpersPantallasHappgiPW.js';
import { testHappgiNominaConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Nómina > Herramientas > Previsualizar Formatos. Revisado en vivo el 14-dic-2026 (empresa 8902, AutNomina).
 * Prueba de humo: valida tipo de formato, formato, Limpiar y Ver sin error. No genera el formato.
 */

test.describe('Herramientas Nomina - Test Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiNominaConfig.pagina);
    });

    test('Herramientas Previsualizar Formatos - Test Happgi', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiNominaConfig);
        await validarPantallaHappgi(page, { modulo: 'Herramientas', opcion: 'Previsualizar Formatos', elementos: ['#txtPrevisualizarFormatos_TipoFormato', '#txtPrevisualizarFormatos_Formato', '#BtnPrevisualizarFormatos_Limpiar', '#BtnPrevisualizarFormatos_Ver'] });
        await cerrarSesion(page);
    });
});
