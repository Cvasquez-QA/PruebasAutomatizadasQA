import {
    test,
    expect,
    ingresarAplicacion,
    cerrarSesion
} from '../../../../../Funciones/HelpersHappgiPW.js';
import { validarPantallaHappgi } from '../../../../../Funciones/HelpersPantallasHappgiPW.js';
import { testHappgiPosConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * POS > Utilitarios: Activar y Generales. Revisado en vivo el 14-dic-2026 (empresa 8902, AutPos).
 * Prueba de humo: valida controles sin error. No activa documentos ni ejecuta utilidades.
 */

test.describe('Utilitarios POS - Test Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiPosConfig.pagina);
    });

    test('Utilitarios Activar - Test Happgi', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiPosConfig);
        await validarPantallaHappgi(page, { modulo: 'Utilitarios', opcion: 'Activar', elementos: ['#frmActivarDocumentos', '#txtActivarDocumentos_Transaccion', '#txtActivarDocumentos_DocumentoI', '#txtActivarDocumentos_DocumentoF', '#BtnActivarDocumentos_Aceptar'] });
        await cerrarSesion(page);
    });

    test('Utilitarios Generales - Test Happgi', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiPosConfig);
        await validarPantallaHappgi(page, { modulo: 'Utilitarios', opcion: 'Generales', elementos: ['#TxtUtilidadesGenerales_Utilidad', '#BtnUtilidadesGenerales_Ejecutar'] });
        await cerrarSesion(page);
    });
});
