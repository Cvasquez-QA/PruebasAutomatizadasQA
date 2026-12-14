import { test } from '@playwright/test';
import { cerrarSesion360, ingresarAplicacion } from '../../../../../../Funciones/HelpersHgi360PW.js';
import { validarPantallaNomina360 } from '../../../../../../Funciones/HelpersPantallasNomina360PW.js';
import { testPhConfig } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * PH > Movimientos > General (Horarios, Facturación, Novedades, Generar Documentos). Revisado en vivo el 14-dic-2026 (empresa 8902, AutPH).
 * Prueba de humo: abre cada pantalla y valida sus controles principales y que no salga error. No crea series de facturación, no registra novedades ni genera, elimina o liquida intereses.
 * Usa validarPantallaNomina360 (HelpersPantallasNomina360PW.js): abre cualquier módulo > opción del menú de tarjetas.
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

test.describe('Prueba Movimientos General PH - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPhConfig.pagina);
    });

    test('Prueba Movimientos General PH - Test Hgi360', async ({ page }) => {
        await ingresarAplicacion(page, testPhConfig);
        for (const pantalla of PANTALLAS) {
            await validarPantallaNomina360(page, pantalla);
        }
        await cerrarSesion360(page);
    });
});
