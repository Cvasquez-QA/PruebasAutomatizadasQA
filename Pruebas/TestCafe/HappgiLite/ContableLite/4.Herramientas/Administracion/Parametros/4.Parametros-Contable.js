import { Selector } from 'testcafe';
import {
    ingresarAplicacion,
    cerrarSesion
} from '../../../../../../../Funciones/HelpersHappgi.js';
import { validarPestanaParametrosHappgi } from '../../../../../../../Funciones/HelpersPantallasHappgi.js';
import { testHappgiLiteContableConfig } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Herramientas > Parámetros > Contable (tabs_parametros_Contable) desde Contable. Revisado en vivo en Plus (8902) y confirmado en el menú de Lite 8901 con AutContable el 14-dic-2026.
 * Valida que existan los controles, recorre las subpestañas, pasa a modo Editar y cierra sin guardar.
 * Happgi Lite Contable no tiene las pestañas CRM, Móvil, PH ni E-Commerce (revisado en vivo).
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

fixture `Parámetros Contable - Contable - Test HappgiLite`
    .page(testHappgiLiteContableConfig.pagina);

test('Parámetros Contable - controles y modo edición - Test HappgiLite', async t => {
    await ingresarAplicacion(t, testHappgiLiteContableConfig);
    await validarPestanaParametrosHappgi(t, { clave: 'Contable', ids: IDS, subpestanas: [], grid: null });
    await cerrarSesion(t);
});
