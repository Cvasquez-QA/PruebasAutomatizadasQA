import { test } from '@playwright/test';
import { cerrarSesion360, ingresarAplicacion } from '../../../../../Funciones/HelpersHgi360PW.js';
import { validarPantallaNomina360 } from '../../../../../Funciones/HelpersPantallasNomina360PW.js';
import { testPhConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * PH > Utilitarios > Utilidades. Revisado en vivo el 14-dic-2026 (empresa 8902, AutPH).
 * Prueba de humo: abre cada pantalla y valida sus controles principales y que no salga error. No ejecuta utilidades, no imprime, no unifica códigos ni asigna precios.
 * Usa validarPantallaNomina360 (HelpersPantallasNomina360PW.js): abre cualquier módulo > opción del menú de tarjetas.
 */
const PANTALLAS = [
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
        "opcion": "Cambio Movimiento",
        "titulo": "Unifica productos, terceros o transacciones",
        "elementos": [
            "#cmv_step_1",
            "#BtnCambioMovimiento_Aceptar"
        ]
    },
    {
        "modulo": "Utilitarios",
        "opcion": "Asignar Precios",
        "titulo": "Asigne los precios de venta",
        "elementos": [
            "#CboPrecio_AsignarPrecios",
            "#CboBase_AsignarPrecios",
            "#TxtPorcentaje_AsignarPrecios"
        ]
    }
];

test.describe('Prueba Pantallas Utilitarios PH - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPhConfig.pagina);
    });

    test('Prueba Pantallas Utilitarios PH - Test Hgi360', async ({ page }) => {
        await ingresarAplicacion(page, testPhConfig);
        for (const pantalla of PANTALLAS) {
            await validarPantallaNomina360(page, pantalla);
        }
        await cerrarSesion360(page);
    });
});
