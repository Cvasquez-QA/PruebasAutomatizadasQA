import {
    test,
    expect,
    ingresarAplicacion,
    cerrarSesion
} from '../../../../../../Funciones/HelpersHappgiPW.js';
import { validarPantallaHappgi } from '../../../../../../Funciones/HelpersPantallasHappgiPW.js';
import { testHappgiPosConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * POS > Herramientas: Previsualizar Formatos y Contabilidad (interfaz contable). Revisado en vivo el 14-dic-2026
 * (empresa 8902, AutPos). Prueba de humo: valida controles sin error. No genera formatos ni la interfaz contable.
 */

test.describe('Herramientas POS - Test Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiPosConfig.pagina);
    });

    test('Herramientas Previsualizar Formatos - Test Happgi', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiPosConfig);
        await validarPantallaHappgi(page, { modulo: 'Herramientas', opcion: 'Previsualizar Formatos', elementos: ['#txtPrevisualizarFormatos_TipoFormato', '#txtPrevisualizarFormatos_Formato', '#BtnPrevisualizarFormatos_Limpiar', '#BtnPrevisualizarFormatos_Ver'] });
        await cerrarSesion(page);
    });

    test('Herramientas Contabilidad - Test Happgi', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiPosConfig);
        await validarPantallaHappgi(page, { modulo: 'Herramientas', opcion: 'Contabilidad', elementos: ['#TxtContabilidad_Transaccion', '#txtContabilidad_Grupo', '#BtnContabilidad_Generar'] });
        await cerrarSesion(page);
    });
});
