import { test } from '@playwright/test';
import { cerrarSesion360, ingresarAplicacion } from '../../../../../../Funciones/HelpersHgi360PW.js';
import { validarPantallaNomina360 } from '../../../../../../Funciones/HelpersPantallasNomina360PW.js';
import { testContable8901Config } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Contable > Herramientas > Administracion > Previsualizar Formatos. Revisado en vivo el 14-dic-2026 (empresa 8902, AutContable).
 * Prueba de humo: abre la pantalla y valida el paso 1 (tipo de formato y formato) y los botones Limpiar y Ver.
 * Usa validarPantallaNomina360 (HelpersPantallasNomina360PW.js): abre cualquier módulo > opción del menú de tarjetas.
 */
const PANTALLAS = [
    {
        "modulo": "Herramientas",
        "opcion": "Previsualizar Formatos",
        "titulo": "Genere una vista previa del formato",
        "elementos": [
            "#txtPrevisualizarFormatos_TipoFormato",
            "#txtPrevisualizarFormatos_Formato",
            "#BtnPrevisualizarFormatos_Limpiar",
            "#BtnPrevisualizarFormatos_Ver"
        ]
    }
];

test.describe('Prueba Previsualizar Formatos Contable - Test Hgi360 Standard', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testContable8901Config.pagina);
    });

    test('Prueba Previsualizar Formatos Contable - Test Hgi360 Standard', async ({ page }) => {
        await ingresarAplicacion(page, testContable8901Config);
        for (const pantalla of PANTALLAS) {
            await validarPantallaNomina360(page, pantalla);
        }
        await cerrarSesion360(page);
    });
});
