import { test } from '@playwright/test';
import { cerrarSesion360, ingresarAplicacion } from '../../../../../Funciones/HelpersHgi360PW.js';
import { validarPantallaNomina360 } from '../../../../../Funciones/HelpersPantallasNomina360PW.js';
import { testAdmin8901Config } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Administrativo > Utilitarios. Revisado en vivo el 14-dic-2026 (empresa 8902, AutAdmin).
 * Standard (8901): portada desde Enterprise el 14-dic-2026; menú, ids, datos y plantillas revisados en vivo en 8901 (AutAdmin).
 * Prueba de humo: abre cada pantalla y valida sus controles principales y que no salga error. No importa extractos,
 * no genera conciliaciones ni pagos, no ejecuta utilidades generales, no activa documentos, no asigna ni reliquida
 * precios, no imprime, no unifica códigos ni borra temporales. Dispersión de Fondos tiene su propia prueba.
 * Standard solo tiene Extractos, Conciliación, Generales, Activar y Reimpresión Documentos (más Dispersión de Fondos, con prueba propia). Las pantallas comunes con POS se copiaron de PosWeb(PW)\5.Utilitarios\PantallasUtilitarios.js y se validaron en Administrativo.
 * Usa validarPantallaNomina360: abre cualquier módulo > opción del menú de tarjetas.
 */
const PANTALLAS = [
    {
        "modulo": "Utilitarios",
        "opcion": "Extractos",
        "titulo": "Seleccione el banco, el origen y el archivo del extracto",
        "elementos": [
            "#txtExtracto_StrBanco",
            "#txtExtracto_Origen",
            "#BtnExtracto_Importar",
            "#gridExtracto"
        ]
    },
    {
        "modulo": "Utilitarios",
        "opcion": "Conciliación",
        "titulo": "Seleccione el banco y el orden para generar la conciliación",
        "elementos": [
            "#txtConciliacion_StrBanco",
            "#txtConciliacion_Orden",
            "#BtnConciliacion_Generar",
            "#gridConciliacion"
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
    },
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
    }
];

test.describe('Prueba Pantallas Utilitarios Admin - Test Hgi360 Standard', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdmin8901Config.pagina);
    });

    test('Prueba Pantallas Utilitarios Admin - Test Hgi360 Standard', async ({ page }) => {
        await ingresarAplicacion(page, testAdmin8901Config);
        for (const pantalla of PANTALLAS) {
            await validarPantallaNomina360(page, pantalla);
        }
        await cerrarSesion360(page);
    });
});
