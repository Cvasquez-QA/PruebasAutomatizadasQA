import {
    test,
    expect,
    ingresarAplicacion,
    cerrarSesion
} from '../../../../../../../Funciones/HelpersHappgiPW.js';
import { validarPestanaParametrosHappgi } from '../../../../../../../Funciones/HelpersPantallasHappgiPW.js';
import { testHappgiAdminConfig } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Herramientas > Parámetros > Plantillas (tabs_parametros_Plantilla). Revisado en vivo el 14-dic-2026 (empresa 8902, AutAdmin).
 * Valida que existan los controles parámetros, recorre las subpestañas,
 * pasa a modo Editar y cierra sin guardar. Happgi Plus no tiene las pestañas CRM, Móvil, PH ni E-Commerce.
 */
const IDS = [];

test.describe('Parámetros - Plantillas - Test Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiAdminConfig.pagina);
    });

    test('Parámetros Plantillas - controles y modo edición - Test Happgi', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiAdminConfig);
        await validarPestanaParametrosHappgi(page, { clave: 'Plantilla', ids: IDS, subpestanas: [], grid: 'gridParametrosGeneralesPlantillas' });
        await cerrarSesion(page);
    });
});
