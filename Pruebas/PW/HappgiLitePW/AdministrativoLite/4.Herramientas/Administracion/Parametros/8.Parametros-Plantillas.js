import {
    test,
    expect,
    ingresarAplicacion,
    cerrarSesion
} from '../../../../../../../Funciones/HelpersHappgiPW.js';
import { validarPestanaParametrosHappgi } from '../../../../../../../Funciones/HelpersPantallasHappgiPW.js';
import { testHappgiLiteAdminConfig } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Herramientas > Parámetros > Plantillas (tabs_parametros_Plantilla). Revisado en vivo el 14-dic-2026 (empresa 8901, AutAdmin).
 * Valida que existan los controles parámetros, recorre las subpestañas,
 * pasa a modo Editar y cierra sin guardar. Happgi Lite no tiene las pestañas CRM, Móvil, PH ni E-Commerce.
 */
const IDS = [];

test.describe('Parámetros - Plantillas - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteAdminConfig.pagina);
    });

    test('Parámetros Plantillas - controles y modo edición - Test HappgiLite', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiLiteAdminConfig);
        await validarPestanaParametrosHappgi(page, { clave: 'Plantilla', ids: IDS, subpestanas: [], grid: 'gridParametrosGeneralesPlantillas' });
        await cerrarSesion(page);
    });
});
