import { test } from '@playwright/test';
import { cerrarSesion360, ingresarAplicacion } from '../../../../../Funciones/HelpersHgi360PW.js';
import { validarPantallaNomina360 } from '../../../../../Funciones/HelpersPantallasNomina360PW.js';
import { testAdminConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Administrativo > Utilitarios. Revisado en vivo el 14-dic-2026 (empresa 8902, AutAdmin).
 * Prueba de humo: abre cada pantalla y valida sus controles principales y que no salga error. No importa extractos,
 * no genera conciliaciones ni pagos, no ejecuta utilidades generales, no activa documentos, no asigna ni reliquida
 * precios, no imprime, no unifica códigos ni borra temporales. Dispersión de Fondos tiene su propia prueba.
 * Las 9 pantallas comunes con POS se copiaron de PosWeb(PW)\5.Utilitarios\PantallasUtilitarios.js y se validaron en Administrativo.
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
        "opcion": "Programación Pagos",
        "titulo": "Indique las fechas y cargue las cuentas por pagar",
        "elementos": [
            "#txtAdProgramacionPagos_FechaPago",
            "#txtAdProgramacionPagos_FechaCorte",
            "#BtnCargarAdProgramacionPagos",
            "#ListagridAdProgramacionPagos"
        ]
    },
    {
        "modulo": "Utilitarios",
        "opcion": "Recaudo Empresarial",
        "titulo": "Programe o importe el recaudo empresarial",
        "elementos": [
            "#txtAdRecaudoEmpresarial_Banco",
            "#txtAdRecaudoEmpresarial_FormaPago",
            "#BtnCargarPagosAdRecaudoEmpresarial",
            "#gridAdRecaudoEmpresarial"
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

test.describe('Prueba Pantallas Utilitarios Admin - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('Prueba Pantallas Utilitarios Admin - Test Hgi360', async ({ page }) => {
        await ingresarAplicacion(page, testAdminConfig);
        for (const pantalla of PANTALLAS) {
            await validarPantallaNomina360(page, pantalla);
        }
        await cerrarSesion360(page);
    });
});
