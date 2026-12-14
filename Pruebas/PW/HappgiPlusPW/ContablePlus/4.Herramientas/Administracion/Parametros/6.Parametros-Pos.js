import {
    test,
    expect,
    ingresarAplicacion,
    cerrarSesion
} from '../../../../../../../Funciones/HelpersHappgiPW.js';
import { validarPestanaParametrosHappgi } from '../../../../../../../Funciones/HelpersPantallasHappgiPW.js';
import { testHappgiContableConfig } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Herramientas > Parámetros > Pos (tabs_parametros_Pos) desde Contable. Revisado en vivo el 14-dic-2026 (empresa 8902; portada a Contable el 14-dic-2026, AutContable).
 * Valida que existan los controles, recorre las subpestañas, pasa a modo Editar y cierra sin guardar.
 * Happgi Plus Contable no tiene las pestañas CRM, Móvil, PH ni E-Commerce (revisado en vivo).
 */
const IDS = [
    'TxtParametrosGenerales_Pos_Parametro1',
    'TxtParametrosGenerales_Pos_Parametro2',
    'TxtParametrosGenerales_Pos_Formato',
    'TxtParametrosGenerales_Pos_IntTempxUsuario',
    'TxtParametrosGenerales_Pos_IntPBalanza',
    'TxtParametrosGenerales_Pos_IntPBalanzaBs',
    'TxtParametrosGenerales_Pos_IntPBalanzaBDatos',
    'TxtParametrosGenerales_Pos_IntPBalanzaParidad',
    'TxtParametrosGenerales_Pos_IntPBalanzaBParada'
];

test.describe('Parámetros Contable - Pos - Test Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiContableConfig.pagina);
    });

    test('Parámetros Pos - controles y modo edición - Test Happgi', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiContableConfig);
        await validarPestanaParametrosHappgi(page, { clave: 'Pos', ids: IDS, subpestanas: [], grid: null });
        await cerrarSesion(page);
    });
});
