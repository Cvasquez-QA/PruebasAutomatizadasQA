import {
    test,
    expect,
    ingresarAplicacion,
    cerrarSesion
} from '../../../../../../../Funciones/HelpersHappgiPW.js';
import { validarPestanaParametrosHappgi } from '../../../../../../../Funciones/HelpersPantallasHappgiPW.js';
import { testHappgiNominaConfig } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Herramientas > Parámetros > Contable (tabs_parametros_Contable) desde Nómina. Revisado en vivo el 14-dic-2026
 * (empresa 8902, AutNomina). Valida que existan los 20 controles, recorre las subpestañas, pasa a modo Editar
 * y cierra sin guardar. Las pruebas que guardan valores en esta pestaña están en AdministrativoPlus.
 */
const IDS = [
    'TxtPrm_Contable_IntInterfazLinea',
    'TxtPrm_Contable_IntIndirectosXtercero',
    'TxtPrm_Contable_IntTercero2',
    'TxtPrm_Contable_IntActualizaValorConBase',
    'TxtPrm_Contable_IntConCuadra',
    'TxtPrm_Contable_IntDescuadreInterfaz',
    'TxtPrm_Contable_IntMaestrosXempresa',
    'TxtPrm_Contable_IntPasaValorCero',
    'TxtPrm_Contable_StrDetCarteraCtaGasto',
    'TxtPrm_Contable_StrDetCarteraCtaDeterioro',
    'TxtParametrosGenerales_Params_IntTipoArchivoPlano',
    'TxtParametrosGenerales_Params_IntBloqueoDocumentoInterfaz',
    'TxtPrm_Contable_IntDecimalesCon',
    'TxtPrm_Contable_StrFormatoValorContable',
    'TxtPrm_Contable_IntFormatoDocumentoCon',
    'TxtPrm_Contable_StrRepLegal',
    'TxtPrm_Contable_StrContador',
    'TxtPrm_Contable_StrTerceroDian',
    'TxtPrm_Contable_StrRevisorFiscal',
    'TxtParametrosGenerales_Params_StrNombreActParametro1'
];

test.describe('Parámetros Nomina - Contable - Test Happgi', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiNominaConfig.pagina);
    });

    test('Parámetros Contable - controles y modo edición - Test Happgi', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiNominaConfig);
        await validarPestanaParametrosHappgi(page, { clave: 'Contable', ids: IDS, subpestanas: [], grid: null });
        await cerrarSesion(page);
    });
});
