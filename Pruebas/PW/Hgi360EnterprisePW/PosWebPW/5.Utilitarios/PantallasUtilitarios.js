import { test } from '@playwright/test';
import { cerrarSesion360, ingresarAplicacion } from '../../../../../Funciones/HelpersHgi360PW.js';
import { validarPantallaNomina360 } from '../../../../../Funciones/HelpersPantallasNomina360PW.js';
import { testPosWebConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * POS > Utilitarios (Generales y Utilidades). Revisado en vivo el 14-dic-2026 (empresa 8902, AutPos).
 * Prueba de humo: abre cada pantalla y valida sus controles principales y que no salga error. No activa documentos, no asigna ni reliquida precios, no imprime, no unifica códigos ni borra temporales.
 * Usa validarPantallaNomina360 (HelpersPantallasNomina360PW.js): abre cualquier módulo > opción del menú de tarjetas.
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
        "opcion": "Asignar Precios",
        "titulo": "Asigne los precios de venta",
        "elementos": [
            "#CboPrecio_AsignarPrecios",
            "#CboBase_AsignarPrecios",
            "#TxtPorcentaje_AsignarPrecios",
            "#CmdGenerar_AsignarPrecios"
        ]
    },
    {
        "modulo": "Utilitarios",
        "opcion": "Parametrización Puntos",
        "titulo": "Parametrize la redención de puntos",
        "elementos": [
            "#gridPrmPuntosProducto",
            "#gridPrmPuntosFormaPago"
        ]
    },
    {
        "modulo": "Utilitarios",
        "opcion": "Ofertas",
        "titulo": "Consulte y gestione las ofertas",
        "elementos": [
            "#Promocion_TipoConsulta",
            "#Promocion_Vigentes",
            "#Promocion_BtnConsultar"
        ]
    },
    {
        "modulo": "Utilitarios",
        "opcion": "Impresión Etiquetas",
        "titulo": "Cargue productos e imprima etiquetas",
        "elementos": [
            "#PnlGestionImpresionEtiquetas",
            "#BtnImpresionEtiquetas_Cargar",
            "#BtnImpresionEtiquetas_Limpiar"
        ]
    },
    {
        "modulo": "Utilitarios",
        "opcion": "Reliquida Precio",
        "titulo": "Consulta de documentos",
        "elementos": [
            "#TxtTransaccion_ReliquidaPrecio",
            "#TxtDocumento_ReliquidaPrecio",
            "#BtnConsultar_ReliquidaPrecio",
            "#GrdResultados_ReliquidaPrecio"
        ]
    },
    {
        "modulo": "Utilitarios",
        "opcion": "Gestión Temporales",
        "titulo": "Documentos temporales pendientes",
        "elementos": [
            "#GestionTemporales_DocPendientes"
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
    }
];

test.describe('Prueba Pantallas Utilitarios Pos - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPosWebConfig.pagina);
    });

    test('Prueba Pantallas Utilitarios Pos - Test Hgi360', async ({ page }) => {
        await ingresarAplicacion(page, testPosWebConfig);
        for (const pantalla of PANTALLAS) {
            await validarPantallaNomina360(page, pantalla);
        }
        await cerrarSesion360(page);
    });
});
