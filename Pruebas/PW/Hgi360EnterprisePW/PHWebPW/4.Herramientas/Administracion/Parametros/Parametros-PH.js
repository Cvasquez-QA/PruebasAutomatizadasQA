import { test, expect } from '@playwright/test';
import { cerrarSesion360, ingresarAplicacion } from '../../../../../../../Funciones/HelpersHgi360PW.js';
import { validarPantallaNomina360 } from '../../../../../../../Funciones/HelpersPantallasNomina360PW.js';
import { testPhConfig } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * PH > Herramientas > Administración > Parámetros, pestaña PH. Revisado en vivo el 14-dic-2026 (empresa 8902, AutPH).
 * Prueba de humo: abre Parámetros, entra a la pestaña PH y valida sus campos (propietario/tercero aux, tiempo asamblea, documentos, incentivos, decimales de votos). No edita ni guarda.
 * Usa validarPantallaNomina360 (HelpersPantallasNomina360PW.js): abre cualquier módulo > opción del menú de tarjetas.
 */
const PANTALLAS = [
    {
        "modulo": "Herramientas",
        "opcion": "Parámetros",
        "tarjeta": "Administracion",
        "elementos": [
            "#tabs_parametros_PH",
            "#BtnEditar_btn"
        ]
    }
];

PANTALLAS[0].despues = async page => {
    await page.locator('#tabs_parametros_PH').filter({ visible: true }).first().click();
    for (const campo of ["#txtParametrosGenerales_Gen_IntPhTerceroAux", "#TxtParametrosGenerales_General_IntPhTiempoAsamblea", "#txtParametrosGenerales_Gen_IntDocVal1", "#txtParametrosGenerales_Gen_IntIncentivoModo", "#TxtParametrosGenerales_General_IntDecimalesVotos"]) {
        await expect(page.locator(campo).filter({ visible: true }).first(), `Parámetros PH: no apareció ${campo}`).toBeVisible({ timeout: 15000 });
    }
};

test.describe('Prueba Parametros pestaña PH - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPhConfig.pagina);
    });

    test('Prueba Parametros pestaña PH - Test Hgi360', async ({ page }) => {
        await ingresarAplicacion(page, testPhConfig);
        for (const pantalla of PANTALLAS) {
            await validarPantallaNomina360(page, pantalla);
        }
        await cerrarSesion360(page);
    });
});
