import { test } from '@playwright/test';
import { cerrarSesion360, ingresarAplicacion } from '../../../../../Funciones/HelpersHgi360PW.js';
import { validarPantallaNomina360 } from '../../../../../Funciones/HelpersPantallasNomina360PW.js';
import { testAdminConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Administrativo > Reportes > Documentos Formato y Maestro de Reportes. Revisado en vivo el 14-dic-2026 (8902, AutAdmin).
 * Prueba de humo: abre el visor (lista de plantillas, Generar, contenedor; no genera el PDF) y la lista del Maestro de Reportes.
 * Usa validarPantallaNomina360 (HelpersPantallasNomina360): abre cualquier módulo > opción del menú de tarjetas.
 */
const PANTALLAS = [
    {
        "modulo": "Reportes",
        "opcion": "Documentos Formato",
        "titulo": "No hay ningún reporte seleccionado",
        "elementos": [
            "[id$=\"_SlbListaPlantillas\"]",
            "[id$=\"_BtnGenerar\"]",
            "[id$=\"_ViewerContainer\"]"
        ]
    },
    {
        "modulo": "Reportes",
        "opcion": "Maestro de Reportes",
        "elementos": [
            "#gridReportes"
        ]
    }
];

test.describe('Prueba Documentos Formato y Maestro de Reportes Admin - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdminConfig.pagina);
    });

    test('Prueba Documentos Formato y Maestro de Reportes Admin - Test Hgi360', async ({ page }) => {
        await ingresarAplicacion(page, testAdminConfig);
        for (const pantalla of PANTALLAS) {
            await validarPantallaNomina360(page, pantalla);
        }
        await cerrarSesion360(page);
    });
});
