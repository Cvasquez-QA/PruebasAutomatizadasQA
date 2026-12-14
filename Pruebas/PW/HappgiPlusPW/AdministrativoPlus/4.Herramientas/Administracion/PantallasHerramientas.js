import {
    test,
    expect,
    ingresarAplicacion,
    cerrarSesion
} from '../../../../../../Funciones/HelpersHappgiPW.js';
import { validarPantallaHappgi } from '../../../../../../Funciones/HelpersPantallasHappgiPW.js';
import { testHappgiAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Administrativo > Herramientas: Previsualizar Formatos, Contabilidad (interfaz contable) y Movimiento (importación).
 * Revisado en vivo el 14-dic-2026 (empresa 8902, AutAdmin). Prueba de humo: valida controles sin error.
 * No genera la interfaz contable ni importa archivos.
 */

test.describe('Herramientas Administrativo - Test Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiAdminConfig.pagina);
    });

    test('Herramientas Previsualizar Formatos - Test Happgi', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiAdminConfig);
        await validarPantallaHappgi(page, { modulo: 'Herramientas', opcion: 'Previsualizar Formatos', elementos: ['#txtPrevisualizarFormatos_TipoFormato', '#txtPrevisualizarFormatos_Formato', '#BtnPrevisualizarFormatos_Limpiar', '#BtnPrevisualizarFormatos_Ver'] });
        await cerrarSesion(page);
    });

    test('Herramientas Contabilidad - Test Happgi', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiAdminConfig);
        await validarPantallaHappgi(page, { modulo: 'Herramientas', opcion: 'Contabilidad', elementos: ['#TxtContabilidad_Transaccion', '#txtContabilidad_Grupo', '#BtnContabilidad_Generar'] });
        await cerrarSesion(page);
    });

    test('Herramientas Movimiento - Test Happgi', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiAdminConfig);
        await validarPantallaHappgi(page, { modulo: 'Herramientas', opcion: 'Movimiento', elementos: ['#txtAdmMovimiento_Tipo', '#DropZoneAdmMovimiento', '#BtnAdmMovimiento_Importar'] });
        await cerrarSesion(page);
    });
});
