import { test } from '@playwright/test';
import { cerrarSesion360, ingresarAplicacion } from '../../../../../Funciones/HelpersHgi360PW.js';
import { validarPantallaNomina360 } from '../../../../../Funciones/HelpersPantallasNomina360PW.js';
import { testContable8901Config } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Contable > Procesos (Generales: Actualiza Movimiento, Indirectos, Diferidos, Cierre Anual; Otros: Ajuste Saldos Adm, Apertura NIIF). Controles leídos en vivo el 14-dic-2026 (8901, AutContable). No pulsa Ejecutar ni Generar.
 * Prueba de humo (nueva, 14-dic-2026, HGI360 Standard 8901): abre cada pantalla, valida sus controles principales y que no salga error. No ejecuta procesos.
 */
const PANTALLAS = [
    {
        "modulo": "Procesos",
        "opcion": "Actualiza Movimiento",
        "titulo": "Actualiza Movimiento",
        "elementos": [
            "#ActualizaMovimientoContainer",
            "#ActualizaMovimientoContainer_BtnEjecutar"
        ]
    },
    {
        "modulo": "Procesos",
        "opcion": "Indirectos",
        "titulo": "costos indirectos",
        "elementos": [
            "#txt_lista_IndirectosConGrupo",
            "#gridIndirectosCon",
            "#txt_lista_IndirectosConComprobante",
            "#BtnGenerarIndirectosCon"
        ]
    },
    {
        "modulo": "Procesos",
        "opcion": "Diferidos",
        "titulo": "proceso de diferidos",
        "elementos": [
            "#txt_lista_DiferidosConComprobante",
            "#txtDiferidosCon_Fecha",
            "#BtnGenerarDiferidosCon",
            "#gridDiferidosCon"
        ]
    },
    {
        "modulo": "Procesos",
        "opcion": "Cierre Anual",
        "titulo": "cierre anual contable",
        "elementos": [
            "#txt_lista_CierreAnualGrupo",
            "#gridCierreAnual",
            "#txt_lista_CierreAnualComprobante",
            "#BtnGenerarCierreAnual"
        ]
    },
    {
        "modulo": "Procesos",
        "opcion": "Ajuste Saldos Adm",
        "titulo": "ajuste de saldos anteriores",
        "elementos": [
            "#txt_lista_AjusteSaldosAntConGrupo",
            "#gridAjusteSaldosAntCon",
            "#BtnGenerarAjusteSaldosAntCon"
        ]
    },
    {
        "modulo": "Procesos",
        "opcion": "Apertura NIIF",
        "titulo": "apertura del plan contable NIIF",
        "elementos": [
            "#BtnCargarTablaAperturaNIIF",
            "#BtnGenerarPlanContableAperturaNIIF",
            "#gridAperturaNIIFCon",
            "#BtnGenerarAperturaNIIFCon"
        ]
    }
];

test.describe('Prueba Pantallas Procesos Contable - Test Hgi360 Standard', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testContable8901Config.pagina);
    });

    test('Prueba Pantallas Procesos Contable - Test Hgi360 Standard', async ({ page }) => {
        await ingresarAplicacion(page, testContable8901Config);
        for (const pantalla of PANTALLAS) {
            await validarPantallaNomina360(page, pantalla);
        }
        await cerrarSesion360(page);
    });
});
