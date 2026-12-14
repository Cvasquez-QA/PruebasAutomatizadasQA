import { test } from '@playwright/test';
import { cerrarSesion360, ingresarAplicacion } from '../../../../../Funciones/HelpersHgi360PW.js';
import { validarPantallaNomina360 } from '../../../../../Funciones/HelpersPantallasNomina360PW.js';
import { testPhConfig } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * PH > Reportes > Otros Reportes > Documentos Formato. Revisado en vivo el 14-dic-2026 (empresa 8902, AutPH).
 * Prueba de humo: abre el visor y valida la lista de plantillas (Comprobante Diario-T, Comprobante Informe Diario Carta), Generar y el contenedor del visor (no genera el PDF).
 * Usa validarPantallaNomina360 (HelpersPantallasNomina360PW.js): abre cualquier módulo > opción del menú de tarjetas.
 */
const PANTALLAS = [
    {
        "modulo": "Reportes",
        "opcion": "Documentos Formato",
        "tarjeta": "Otros Reportes",
        "titulo": "No hay ningún reporte seleccionado",
        "elementos": [
            "[id$=\"_SlbListaPlantillas\"]",
            "[id$=\"_BtnGenerar\"]",
            "[id$=\"_ViewerContainer\"]"
        ]
    }
];

test.describe('Prueba Documentos Formato PH - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPhConfig.pagina);
    });

    test('Prueba Documentos Formato PH - Test Hgi360', async ({ page }) => {
        await ingresarAplicacion(page, testPhConfig);
        for (const pantalla of PANTALLAS) {
            await validarPantallaNomina360(page, pantalla);
        }
        await cerrarSesion360(page);
    });
});
