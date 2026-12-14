import { cerrarSesion360, ingresarAplicacion, limpiarCacheChromeTestCafe } from '../../../../../../Funciones/HelpersHgi360Web.js';
import { validarPantallaNomina360 } from '../../../../../../Funciones/HelpersPantallasNomina360Web.js';
import { testPhConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * PH > Movimientos > General (Horarios, Facturación, Novedades, Generar Documentos). Revisado en vivo el 14-dic-2026 (empresa 8902, AutPH).
 * Prueba de humo: abre cada pantalla y valida sus controles principales y que no salga error. No crea series de facturación, no registra novedades ni genera, elimina o liquida intereses.
 * Usa validarPantallaNomina360 (HelpersPantallasNomina360Web.js): abre cualquier módulo > opción del menú de tarjetas.
 */
const PANTALLAS = [
    {
        "modulo": "Movimientos",
        "opcion": "Horarios",
        "tarjeta": "General",
        "titulo": "Registre la apertura y el cumplimiento de horarios del local",
        "elementos": [
            "#PnlGridLocalesApertura",
            "#txtHorarios_Local"
        ]
    },
    {
        "modulo": "Movimientos",
        "opcion": "Facturación",
        "tarjeta": "General",
        "titulo": "Parámetros de facturación por producto",
        "elementos": [
            "#txtFacturaSerie_Producto",
            "#BtnFacturaSerie_Crear",
            "#BtnFacturaSerie_ActualizaValor",
            "#gridFacturaSerie"
        ]
    },
    {
        "modulo": "Movimientos",
        "opcion": "Novedades",
        "tarjeta": "General",
        "titulo": "Consulte y registre las novedades del origen seleccionado",
        "elementos": [
            "#gridNovedadesDocumentos",
            "#BtnRefreshNovedadesDocumentos"
        ]
    },
    {
        "modulo": "Movimientos",
        "opcion": "Generar Documentos",
        "tarjeta": "General",
        "titulo": "Defina filtros y parámetros para generar o eliminar documentos",
        "elementos": [
            "#btnGenDocPH_GeneraPH",
            "#btnGenDocPH_Intereses",
            "#txtGenDocPH_Transaccion",
            "#txtGenDocPH_DocIni",
            "#datGenDocPH_Fecha"
        ]
    }
];

fixture `Prueba Movimientos General PH - Test Hgi360`
    .page(testPhConfig.pagina)
    .afterEach(async t => {
        await limpiarCacheChromeTestCafe(t);
    });

test('Prueba Movimientos General PH - Test Hgi360', async t => {
    await ingresarAplicacion(t, testPhConfig);
    for (const pantalla of PANTALLAS) {
        await validarPantallaNomina360(t, pantalla);
    }
    await cerrarSesion360(t);
});
