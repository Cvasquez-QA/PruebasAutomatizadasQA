import {
    test,
    expect,
    ingresarAplicacion,
    cerrarSesion
} from '../../../../../../../Funciones/HelpersHappgiPW.js';
import { validarPestanaParametrosHappgi } from '../../../../../../../Funciones/HelpersPantallasHappgiPW.js';
import { testHappgiLiteContableConfig } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Herramientas > Parámetros > Nómina (tabs_parametros_Nomina) desde Contable. Revisado en vivo en Plus (8902) y confirmado en el menú de Lite 8901 con AutContable el 14-dic-2026.
 * Valida que existan los controles, recorre las subpestañas, pasa a modo Editar y cierra sin guardar.
 * Happgi Lite Contable no tiene las pestañas CRM, Móvil, PH ni E-Commerce (revisado en vivo).
 */
const IDS = [
    'TxtPrm_Nomina_StrArp',
    'TxtPrm_Nomina_StrNovedadProducto',
    'TxtPrm_Nomina_StrProductoSeguridadSocial',
    'TxtPrm_Nomina_StrProdutoPrestacionesSociales',
    'TxtPrm_Nomina_IntInTerValo',
    'TxtPrm_Nomina_IntPeriodosNom',
    'TxtPrm_Nomina_IntDecimalesNom',
    'TxtPrm_Nomina_IntNaturalezaJuridica',
    'TxtPrm_Nomina_StrCondicionEspecial',
    'TxtPrm_Nomina_IntFormulasLiqDef',
    'TxtPrm_Nomina_IntFormatoDocumentoNom',
    'TxtPrm_Nomina_IntFormatoPrima',
    'TxtPrm_Nomina_IntFormatoCesantias',
    'TxtPrm_Nomina_IntFormatoCesantiasAnt',
    'TxtPrm_Nomina_IntFormatoLiquidacionDef',
    'TxtPrm_Nomina_IntFormatoCertificadoLab',
    'TxtPrm_Nomina_IntFormatoSaldoContable',
    'TxtPrm_Nomina_StrFormatoCantidadN',
    'TxtPrm_Nomina_StrFormatoValorN',
    'TxtPrm_Nomina_IntCuentaDia31Vac',
    'TxtPrm_Nomina_IntPagaDia31Vac',
    'TxtPrm_Nomina_IntFestivosVacComp',
    'TxtPrm_Nomina_IntVacAnticipadas',
    'TxtPrm_Nomina_IntFestivoVacaciones',
    'TxtPrm_Nomina_IntVacOtroPeriodo',
    'TxtPrm_Nomina_IntVacPromBasico',
    'TxtPrm_Nomina_IntVacacionesNomina',
    'TxtPrm_Nomina_IntDedVacacionesIBC',
    'TxtPrm_Nomina_IntCargaVac',
    'TxtPrm_Nomina_IntPrimaAuxTte',
    'TxtPrm_Nomina_IntCesantiasAuxTte',
    'TxtPrm_Nomina_IntNovedadesPeriodo',
    'TxtPrm_Nomina_IntLiqPorFecha',
    'TxtPrm_Nomina_IntRecargoNovedad',
    'TxtPrm_Nomina_IntVlrFondoSolidaridad',
    'TxtPrm_Nomina_IntDestajo',
    'TxtPrm_Nomina_IntIdentificacionAlt',
    'TxtPrm_Nomina_IntLey1429',
    'TxtPrm_Nomina_IntLey1604',
    'TxtPrm_Nomina_DatFechaExoneracion',
    'TxtPrm_Nomina_IntTipoAportante',
    'TxtPrm_Nomina_IntAportesSLN',
    'TxtPrm_Nomina_IntAjustaDias',
    'TxtPrm_Nomina_IntIbcVacacionesMes',
    'TxtPrm_Nomina_IntVacacionesIBCParafiscales',
    'TxtPrm_Nomina_IntRegimenEspPlanU',
    'TxtPrm_Nomina_IntDeduccionRteFte',
    'TxtPrm_Nomina_StrConceptoBasico',
    'TxtPrm_Nomina_StrConceptoBasicoTurno',
    'TxtPrm_Nomina_StrCHorasOD',
    'TxtPrm_Nomina_StrCHorasON',
    'TxtPrm_Nomina_StrCHorasFD',
    'TxtPrm_Nomina_StrCHorasFN',
    'TxtPrm_Nomina_StrCHorasED',
    'TxtPrm_Nomina_StrCHorasEN',
    'TxtPrm_Nomina_StrConceptoEG',
    'TxtPrm_Nomina_IntDiasEGInicial',
    'TxtPrm_Nomina_StrConceptoEGFinal',
    'TxtPrm_Nomina_StrConceptoLM',
    'TxtPrm_Nomina_StrConceptoLNR',
    'TxtPrm_Nomina_StrConceptoAUS',
    'TxtPrm_Nomina_StrConceptoAT',
    'TxtPrm_Nomina_StrCHorasEFD',
    'TxtPrm_Nomina_StrCHorasEFN',
    'TxtPrm_Nomina_StrConceptoCesantias',
    'TxtPrm_Nomina_StrConceptoIntCesantias',
    'TxtPrm_Nomina_StrConceptoPrima',
    'TxtPrm_Nomina_StrConceptoIndemnizacion',
    'TxtPrm_Nomina_StrConceptoVacaciones',
    'TxtPrm_Nomina_StrConceptoVacacionesCom',
    'TxtPrm_Nomina_StrConceptoVacacionesDef',
    'TxtPrm_Nomina_StrConceptoVacacionesAnt',
    'TxtPrm_Nomina_StrConceptoVacaAnticipada',
    'TxtPrm_Nomina_StrConceptoPriVac',
    'TxtPrm_Nomina_StrConceptoApoyoSostenimiento',
    'TxtPrm_Nomina_IntVacNominaE'
];

test.describe('Parámetros Contable - Nómina - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteContableConfig.pagina);
    });

    test('Parámetros Nómina - controles y modo edición - Test HappgiLite', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiLiteContableConfig);
        await validarPestanaParametrosHappgi(page, { clave: 'Nomina', ids: IDS, subpestanas: ['tabs_parametrosNom_General', 'tabs_parametrosNom_Conceptos', 'tabs_parametrosNom_Dispositivos'], grid: null });
        await cerrarSesion(page);
    });
});
