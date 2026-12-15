import { test } from '@playwright/test';
import { cerrarSesion360, ingresarAplicacion } from '../../../../../Funciones/HelpersHgi360PW.js';
import { validarPantallaNomina360 } from '../../../../../Funciones/HelpersPantallasNomina360PW.js';
import { testPosWeb8901Config } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * POS > Utilitarios (Generales y Utilidades). Revisado en vivo el 14-dic-2026 (empresa 8902, AutPos).
 * Prueba de humo: abre cada pantalla y valida sus controles principales y que no salga error. No activa documentos, no asigna ni reliquida precios, no imprime, no unifica códigos ni borra temporales.
 * Usa validarPantallaNomina360 (HelpersPantallasNomina360PW.js): abre cualquier módulo > opción del menú de tarjetas.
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

test.describe('Prueba Pantallas Utilitarios Pos - Test Hgi360 Standard', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPosWeb8901Config.pagina);
    });

    test('Prueba Pantallas Utilitarios Pos - Test Hgi360 Standard', async ({ page }) => {
        await ingresarAplicacion(page, testPosWeb8901Config);
        for (const pantalla of PANTALLAS) {
            await validarPantallaNomina360(page, pantalla);
        }
        await cerrarSesion360(page);
    });
});
