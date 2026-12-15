import { test } from '@playwright/test';
import { cerrarSesion360, ingresarAplicacion } from '../../../../../Funciones/HelpersHgi360PW.js';
import { validarPantallaNomina360 } from '../../../../../Funciones/HelpersPantallasNomina360PW.js';
import { testContable8901Config } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Contable > Utilitarios > Utilidades (Generales, Cambio Movimiento, Activar). Controles leídos en vivo el 14-dic-2026 (8901, AutContable). No ejecuta utilidades ni cambios masivos.
 * Prueba de humo (nueva, 14-dic-2026, HGI360 Standard 8901): abre cada pantalla, valida sus controles principales y que no salga error. No ejecuta procesos.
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
        "opcion": "Cambio Movimiento",
        "titulo": "Cambio masivo de terceros",
        "elementos": [
            "#frmCambioMovimientoCon",
            "#cmvc_step_1"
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
    }
];

test.describe('Prueba Pantallas Utilitarios Contable - Test Hgi360 Standard', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testContable8901Config.pagina);
    });

    test('Prueba Pantallas Utilitarios Contable - Test Hgi360 Standard', async ({ page }) => {
        await ingresarAplicacion(page, testContable8901Config);
        for (const pantalla of PANTALLAS) {
            await validarPantallaNomina360(page, pantalla);
        }
        await cerrarSesion360(page);
    });
});
