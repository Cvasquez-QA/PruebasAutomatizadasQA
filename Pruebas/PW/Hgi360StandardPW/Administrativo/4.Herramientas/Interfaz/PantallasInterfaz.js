import { test } from '@playwright/test';
import { cerrarSesion360, ingresarAplicacion } from '../../../../../../Funciones/HelpersHgi360PW.js';
import { validarPantallaNomina360 } from '../../../../../../Funciones/HelpersPantallasNomina360PW.js';
import { testAdmin8901Config } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Administrativo Standard > Herramientas > Interfaz: Movimiento, Tesorería e Interfaces > Parámetros Tesorería.
 * Creada el 14-dic-2026; ids y títulos revisados en vivo en 8901 (AutAdmin).
 * Prueba de humo: abre cada pantalla y valida sus controles principales y que no salga error. No importa archivos,
 * no genera documentos de tesorería ni cambia parámetros. Contabilidad y Archivos tienen sus propias pruebas.
 * Usa validarPantallaNomina360: abre cualquier módulo > opción del menú de tarjetas.
 */
const PANTALLAS = [
    {
        "modulo": "Herramientas",
        "opcion": "Movimiento",
        "titulo": "Seleccione el tipo de importación",
        "elementos": [
            "#PnlGestionAdmMovimiento",
            "#txtAdmMovimiento_Tipo",
            "#BtnAdmMovimiento_Importar"
        ]
    },
    {
        "modulo": "Herramientas",
        "opcion": "Tesorería",
        "titulo": "Genere el documento de tesorería desde el calendario de nómina",
        "elementos": [
            "#PnlGestionNomHTesoreria",
            "#txtNomHTesoreria_Tipo",
            "#txtNomHTesoreria_Ano",
            "#txtNomHTesoreria_Periodo",
            "#txtNomHTesoreria_Transaccion",
            "#BtnGenerarNomHTesoreria"
        ]
    },
    {
        "modulo": "Herramientas",
        "opcion": "Parámetros Tesorería",
        "titulo": "Configure los parámetros de pago de tesorería de nómina",
        "elementos": [
            "#PnlGestionNomTesoreriaPrm",
            "#PnlGridNomTesoreriaPrm",
            "#gridNomTesoreriaPrm"
        ]
    }
];

test.describe('Prueba Pantallas Interfaz Admin - Test Hgi360 Standard', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdmin8901Config.pagina);
    });

    test('Prueba Pantallas Interfaz Admin - Test Hgi360 Standard', async ({ page }) => {
        await ingresarAplicacion(page, testAdmin8901Config);
        for (const pantalla of PANTALLAS) {
            await validarPantallaNomina360(page, pantalla);
        }
        await cerrarSesion360(page);
    });
});
