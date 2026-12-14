import {
    test,
    expect,
    ingresarAplicacion,
    cerrarSesion
} from '../../../../../../../Funciones/HelpersHappgiPW.js';
import { validarPestanaParametrosHappgi } from '../../../../../../../Funciones/HelpersPantallasHappgiPW.js';
import { testHappgiNominaConfig } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Herramientas > Parámetros > Defecto (tabs_parametros_Defecto) desde Nómina. Revisado en vivo el 14-dic-2026
 * (empresa 8902, AutNomina). Valida que existan los 24 controles, recorre las subpestañas, pasa a modo Editar
 * y cierra sin guardar. Las pruebas que guardan valores en esta pestaña están en AdministrativoPlus.
 */
const IDS = [
    'PG_TerceroDef',
    'PG_TipoIdDefecto',
    'PG_DireccionDef',
    'txtPG_EmailFE',
    'PG_TelefonoDef',
    'txtPG_CodPostalDIANDef',
    'PG_RegimenDef',
    'PG_TipoPersonaDef',
    'txtPG_TipoTercero',
    'txtPG_Vendedor',
    'txtPG_Ciudad',
    'txtPG_Sector',
    'txtPG_Barrio',
    'txtPG_Entidad',
    'txtPG_Sucursal',
    'txtPG_CCosto',
    'txtPG_SubCCosto',
    'txtPG_Lineas',
    'txtPG_Grupo',
    'txtPG_Unidad',
    'txtPG_TarifaIva',
    'txtPG_FormasDePagoDef',
    'txtPG_TblCptoCambioMoneda',
    'txtPG_TblCptoCambioMonedaCred'
];

test.describe('Parámetros Nomina - Defecto - Test Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiNominaConfig.pagina);
    });

    test('Parámetros Defecto - controles y modo edición - Test Happgi', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiNominaConfig);
        await validarPestanaParametrosHappgi(page, { clave: 'Defecto', ids: IDS, subpestanas: [], grid: null });
        await cerrarSesion(page);
    });
});
