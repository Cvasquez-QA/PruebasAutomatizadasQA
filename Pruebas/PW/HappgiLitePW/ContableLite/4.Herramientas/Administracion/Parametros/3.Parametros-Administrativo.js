import {
    test,
    expect,
    ingresarAplicacion,
    cerrarSesion
} from '../../../../../../../Funciones/HelpersHappgiPW.js';
import { validarPestanaParametrosHappgi } from '../../../../../../../Funciones/HelpersPantallasHappgiPW.js';
import { testHappgiLiteContableConfig } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Herramientas > Parámetros > Administrativo (tabs_parametros_Administrativo) desde Contable. Revisado en vivo en Plus (8902) y confirmado en el menú de Lite 8901 con AutContable el 14-dic-2026.
 * Valida que existan los controles, recorre las subpestañas, pasa a modo Editar y cierra sin guardar.
 * Happgi Lite Contable no tiene las pestañas CRM, Móvil, PH ni E-Commerce (revisado en vivo).
 */
const IDS = [
    'TxtParametrosGenerales_KardexPorDefecto',
    'TxtParametrosGenerales_PrimeroEntradas',
    'TxtParametrosGenerales_ValidaCosteoSalidas',
    'TxtParametrosGenerales_CostoSaldoNegativo',
    'TxtParametrosGenerales_CostoBodega',
    'TxtParametrosGenerales_Valuacion',
    'TxtParametrosGenerales_Costeo',
    'TxtParametrosGenerales_IntInventarioLote',
    'TxtParametrosGenerales_StrNombreLote',
    'TxtParametrosGenerales_IntInvTalla',
    'TxtParametrosGenerales_StrInvDesTalla',
    'TxtParametrosGenerales_IntInvColor',
    'TxtParametrosGenerales_StrInvDesColor',
    'TxtParametrosGenerales_GenInv_IntInvUbicacion',
    'TxtParametrosGenerales_IntFechaLote',
    'TxtParametrosGenerales_GenInv_IntUbicacionLote',
    'TxtParametrosGenerales_GenInv_IntPesoLote',
    'TxtParametrosGenerales_IntCostoLote',
    'TxtParametrosGenerales_GenInv_IntUltUbicacionLote',
    'TxtParametrosGenerales_IntFactorLote',
    'TxtParametrosGenerales_GenInv_IntUsuarioLote',
    'TxtParametrosGenerales_IncluyeDescuento',
    'TxtParametrosGenerales_PorDivision',
    'TxtParametrosGenerales_UtilidadVenta',
    'TxtParametrosGenerales_PrecioCosto',
    'TxtParametrosGenerales_ActualizacionAutomatica',
    'TxtParametrosGenerales_Redondear',
    'TxtParametrosGenerales_IntPedidosXBodega',
    'TxtParametrosGenerales_IntPedidosXLote',
    'TxtParametrosGenerales_IntPedidosXSerie',
    'TxtParametrosGenerales_IntPedidosXDctoRef',
    'TxtParametrosGenerales_IntPedidosXVinculado',
    'TxtParametrosGenerales_IntPedidosXTalla',
    'TxtParametrosGenerales_IntPedidosXColor',
    'TxtParametrosGenerales_IntPedidosSoloSaldo',
    'TxtParametrosGenerales_IntPedidoParcial',
    'TxtParametrosGenerales_IntPedidoIniciaEnPeriodo',
    'TxtParametrosGenerales_IntPedidosXSerie1',
    'TxtParametrosGenerales_IntPedidoCargaCeros',
    'TxtParametrosGenerales_IntPedidoIgnoraNegativos',
    'TxtParametrosGenerales_IntPedidosSoloTercero',
    'TxtParametrosGenerales_CtlExistenciasPedidos',
    'TxtParametrosGenerales_CarteraFormaCxC',
    'TxtParametrosGenerales_CarteraFormaCxP',
    'TxtParametrosGenerales_DiasBloqueo',
    'TxtParametrosGenerales_ControlDias',
    'TxtInteresesPorFraccion',
    'TxtInteresesEnPago',
    'TxtParametrosGenerales_TipoCartera',
    'TxtParametrosGenerales_StrIvaGeneral',
    'TxtParametrosGenerales_IntRestaNotasComisiones',
    'TxtParametrosGenerales_IntImprimeComisionCero',
    'TxtParametrosGenerales_IntComisionFechaVence',
    'TxtParametrosGenerales_IntComisionRecProC',
    'TxtParametrosGenerales_IntDescLista',
    'TxtParametrosGenerales_StrDescSerie',
    'TxtParametrosGenerales_StrDescSerie1',
    'TxtParametrosGenerales_StrDescSerie2',
    'TxtParametrosGenerales_StrDescSerie3',
    'TxtParametrosGenerales_CausacionImpuestos',
    'TxtParametrosGenerales_IntCausacionClaseEnDetalle',
    'TxtParametrosGenerales_IntReteIcaDetalle'
];

test.describe('Parámetros Contable - Administrativo - Test HappgiLite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testHappgiLiteContableConfig.pagina);
    });

    test('Parámetros Administrativo - controles y modo edición - Test HappgiLite', async ({ page }) => {
        await ingresarAplicacion(page, testHappgiLiteContableConfig);
        await validarPestanaParametrosHappgi(page, { clave: 'Administrativo', ids: IDS, subpestanas: ['tabs_parametrosAdmin_Inventarios', 'tabs_parametrosAdmin_Cartera', 'tabs_parametrosAdmin_Documentos'], grid: null });
        await cerrarSesion(page);
    });
});
