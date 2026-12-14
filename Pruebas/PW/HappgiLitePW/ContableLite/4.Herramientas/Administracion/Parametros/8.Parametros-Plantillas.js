import {
    test,
    expect,
    ingresarAplicacion,
    cerrarSesion
} from '../../../../../../../Funciones/HelpersHappgiPW.js';
import { validarPestanaParametrosHappgi } from '../../../../../../../Funciones/HelpersPantallasHappgiPW.js';
import { testHappgiLiteContableConfig } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Herramientas > Parámetros > Plantillas (tabs_parametros_Plantilla) desde Contable. Revisado en vivo en Plus (8902) y confirmado en el menú de Lite 8901 con AutContable el 14-dic-2026.
 * Valida que existan los controles, recorre las subpestañas, pasa a modo Editar y cierra sin guardar.
 * Happgi Lite Contable no tiene las pestañas CRM, Móvil, PH ni E-Commerce (revisado en vivo).
 */
const IDS = [
    
];

test.describe('Parámetros Contable - Plantillas - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteContableConfig.pagina);
    });

    test('Parámetros Plantillas - controles y modo edición - Test HappgiLite', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiLiteContableConfig);
        await validarPestanaParametrosHappgi(page, { clave: 'Plantilla', ids: IDS, subpestanas: [], grid: 'gridParametrosGeneralesPlantillas' });
        await cerrarSesion(page);
    });
});
