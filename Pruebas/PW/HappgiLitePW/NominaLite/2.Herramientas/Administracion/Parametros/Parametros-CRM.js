import {
    test,
    expect,
    ingresarAplicacion,
    cerrarSesion
} from '../../../../../../../Funciones/HelpersHappgiPW.js';
import { validarPestanaParametrosHappgi } from '../../../../../../../Funciones/HelpersPantallasHappgiPW.js';
import { testHappgiLiteNominaConfig } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Herramientas > Parámetros > CRM (tabs_parametros_CRM) desde Nómina. Prueba nueva: en Lite 8901, con AutNomina,
 * Parámetros muestra 12 pestañas (además de las 9 de Admin/Contable trae CRM, Móvil / Servicios y PH); revisada en vivo
 * el 14-dic-2026. Valida que existan los 24 controles, pasa a modo Editar y cierra sin guardar.
 * Al abrir Parámetros el ERP muestra "Método no encontrado ...ConsultaInactivos()" (hallazgo para desarrollo).
 */
const IDS = [
    'TxtPrm_AdminCRM_Parametro1',
    'TxtPrm_AdminCRM_Parametro2',
    'TxtPrm_AdminCRM_Parametro3',
    'TxtPrm_AdminCrm_MostrarTransDoc',
    'TxtPrm_AdminCrm_MostrarFecVen',
    'TxtPrm_AdminCrm_ModFechas',
    'TxtPrm_AdminCrm_Fecha1',
    'TxtPrm_AdminCrm_Fecha2',
    'TxtPrm_AdminCrm_Fecha3',
    'TxtPrm_AdminCrm_Fecha4',
    'TxtPrm_AdminCRM_DesFecha1',
    'TxtPrm_AdminCRM_DesFecha2',
    'TxtPrm_AdminCRM_DesFecha3',
    'TxtPrm_AdminCRM_DesFecha4',
    'TxtPrm_AdminCRM_Parametro4',
    'TxtPrm_AdminCrm_ColorEstado',
    'txtCRM_TblActividadDef',
    'txtCRM_TblCausasDef',
    'txtCRM_TblDiagnosticosDef',
    'txtCRM_TblTiposEventoDef',
    'txtCRM_TblNivelEventoDef',
    'txtCRM_TblEstadosDef',
    'txtCRM_TblReferenciasDef',
    'txtCRM_TblEstadosCierre'
];

test.describe('Parámetros Nomina - CRM - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteNominaConfig.pagina);
    });

    test('Parámetros CRM - controles y modo edición - Test HappgiLite', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiLiteNominaConfig);
        await validarPestanaParametrosHappgi(page, { clave: 'CRM', ids: IDS, subpestanas: [], grid: null });
        await cerrarSesion(page);
    });
});
