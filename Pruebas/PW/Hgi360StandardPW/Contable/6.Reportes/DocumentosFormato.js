import { test } from '@playwright/test';
import { cerrarSesion360, ingresarAplicacion } from '../../../../../Funciones/HelpersHgi360PW.js';
import { validarPantallaNomina360 } from '../../../../../Funciones/HelpersPantallasNomina360PW.js';
import { testContable8901Config } from '../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Contable > Reportes > Otros Reportes > Documentos Formato. Revisado en vivo el 14-dic-2026 (empresa 8902, AutContable).
 * Prueba de humo: abre el visor y valida la lista de plantillas, Generar y el contenedor del visor (no genera el PDF).
 * Usa validarPantallaNomina360 (HelpersPantallasNomina360PW.js): abre cualquier módulo > opción del menú de tarjetas.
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
    }
];

test.describe('Prueba Documentos Formato Contable - Test Hgi360 Standard', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testContable8901Config.pagina);
    });

    test('Prueba Documentos Formato Contable - Test Hgi360 Standard', async ({ page }) => {
        await ingresarAplicacion(page, testContable8901Config);
        for (const pantalla of PANTALLAS) {
            await validarPantallaNomina360(page, pantalla);
        }
        await cerrarSesion360(page);
    });
});
