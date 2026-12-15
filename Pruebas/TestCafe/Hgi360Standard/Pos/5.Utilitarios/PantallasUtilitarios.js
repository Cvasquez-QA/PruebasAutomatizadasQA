import { cerrarSesion360, ingresarAplicacion, limpiarCacheChromeTestCafe } from '../../../../../Funciones/HelpersHgi360Web.js';
import { validarPantallaNomina360 } from '../../../../../Funciones/HelpersPantallasNomina360Web.js';
import { testPosWeb8901Config } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * POS > Utilitarios (Generales y Utilidades). Revisado en vivo el 14-dic-2026 (empresa 8902, AutPos).
 * Prueba de humo: abre cada pantalla y valida sus controles principales y que no salga error. No activa documentos, no asigna ni reliquida precios, no imprime, no unifica códigos ni borra temporales.
 * Usa validarPantallaNomina360 (HelpersPantallasNomina360Web.js): abre cualquier módulo > opción del menú de tarjetas.
 * Standard 8901 (revisado en vivo 14-dic-2026, AutPos): Utilitarios solo tiene Activar, Generales y Reimpresión Documentos.
 */
const PANTALLAS = [
    {
        "modulo": "Utilitarios",
        "opcion": "Activar",
        "titulo": "Active el rango de documentos",
        "elementos": [
            "#frmActivar",
            "#BtnActivar_Aceptar"
        ]
    },
    {
        "modulo": "Utilitarios",
        "opcion": "Reimpresión Documentos",
        "titulo": "Reimprima un rango de documentos",
        "elementos": [
            "#ReimpresionDocumentos_Transaccion",
            "#ReimpresionDocumentos_DocIni",
            "#ReimpresionDocumentos_DocFin",
            "#BtnReimpresionDocumentos_Imprimir"
        ]
    },
    {
        "modulo": "Utilitarios",
        "opcion": "Generales",
        "titulo": "Ejecute utilidades generales sobre la base de datos",
        "elementos": [
            "#txtUtilidadesGenerales_Utilidad",
            "#BtnEjecutarUtilidadesGenerales"
        ]
    }
];

fixture `Prueba Pantallas Utilitarios Pos - Test Hgi360 Standard`
    .page(testPosWeb8901Config.pagina)
    .afterEach(async t => {
        await limpiarCacheChromeTestCafe(t);
    });

test('Prueba Pantallas Utilitarios Pos - Test Hgi360 Standard', async t => {
    await ingresarAplicacion(t, testPosWeb8901Config);
    for (const pantalla of PANTALLAS) {
        await validarPantallaNomina360(t, pantalla);
    }
    await cerrarSesion360(t);
});
