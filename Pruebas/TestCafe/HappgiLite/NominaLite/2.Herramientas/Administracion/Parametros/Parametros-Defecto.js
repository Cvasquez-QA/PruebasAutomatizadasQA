import { Selector } from 'testcafe';
import {
    ingresarAplicacion,
    cerrarSesion
} from '../../../../../../../Funciones/HelpersHappgi.js';
import { validarPestanaParametrosHappgi } from '../../../../../../../Funciones/HelpersPantallasHappgi.js';
import { testHappgiLiteNominaConfig } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Herramientas > Parámetros > Defecto (tabs_parametros_Defecto) desde Nómina. Revisado en vivo el 14-dic-2026
 * (empresa 8901, AutNomina). Valida que existan los 24 controles, recorre las subpestañas, pasa a modo Editar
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

fixture `Parámetros Nomina - Defecto - Test HappgiLite`
    .page(testHappgiLiteNominaConfig.pagina);

test('Parámetros Defecto - controles y modo edición - Test HappgiLite', async t => {
    await ingresarAplicacion(t, testHappgiLiteNominaConfig);
    await validarPestanaParametrosHappgi(t, { clave: 'Defecto', ids: IDS, subpestanas: [], grid: null });
    await cerrarSesion(t);
});
