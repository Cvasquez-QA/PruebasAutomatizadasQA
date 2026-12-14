import {
    test,
    expect,
    ingresarAplicacion,
    cerrarSesion
} from '../../../../../../Funciones/HelpersHappgiPW.js';
import { validarPantallaHappgi } from '../../../../../../Funciones/HelpersPantallasHappgiPW.js';
import { testHappgiLiteAdminConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Administrativo > Herramientas: Contabilidad (interfaz contable) y Movimiento (importación). Happgi Lite no tiene Previsualizar Formatos.
 * Revisado en vivo el 14-dic-2026 (empresa 8901, AutAdmin). Prueba de humo: valida controles sin error.
 * No genera la interfaz contable ni importa archivos.
 */

test.describe('Herramientas Administrativo - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteAdminConfig.pagina);
    });


    test('Herramientas Contabilidad - Test HappgiLite', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiLiteAdminConfig);
        await validarPantallaHappgi(page, { modulo: 'Herramientas', opcion: 'Contabilidad', elementos: ['#TxtContabilidad_Transaccion', '#txtContabilidad_Grupo', '#BtnContabilidad_Generar'] });
        await cerrarSesion(page);
    });

    test('Herramientas Movimiento - Test HappgiLite', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiLiteAdminConfig);
        await validarPantallaHappgi(page, { modulo: 'Herramientas', opcion: 'Movimiento', elementos: ['#txtAdmMovimiento_Tipo', '#DropZoneAdmMovimiento', '#BtnAdmMovimiento_Importar'] });
        await cerrarSesion(page);
    });
});
