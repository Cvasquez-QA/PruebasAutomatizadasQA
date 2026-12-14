import { test } from '@playwright/test';
import { cerrarSesion360, ingresarAplicacion } from '../../../../../../Funciones/HelpersHgi360PW.js';
import { validarPantallaNomina360 } from '../../../../../../Funciones/HelpersPantallasNomina360PW.js';
import { testAdmin8901Config } from '../../../../../../ParametrosPruebas/ParametrosPruebas.js';

/**
 * Standard (8901): creada el 14-dic-2026 a partir de la versión de POS/PH; pantalla e ids revisados en vivo en 8901 (AutAdmin).
 * POS > Herramientas > Perfiles > Cambio Periodo. Revisado en vivo el 14-dic-2026 (empresa 8902, AutPos).
 * Prueba de humo: abre Cambio Periodo y valida perfil, año, periodo, modo y empresa. No guarda (cambiar el periodo afecta a los demás usuarios del perfil).
 * Usa validarPantallaNomina360 (HelpersPantallasNomina360PW.js): abre cualquier módulo > opción del menú de tarjetas.
 */
const PANTALLAS = [
    {
        "modulo": "Herramientas",
        "opcion": "Cambio Periodo",
        "titulo": "Registre o modifique la información del periodo",
        "elementos": [
            "#TxtCambioPeriodoPerfil_Perfil",
            "#TxtCambioPeriodoPerfil_Anyo",
            "#TxtCambioPeriodoPerfil_Periodo",
            "#TxtCambioPeriodoPerfil_ModoCon",
            "#TxtCambioPeriodoPerfil_Empresa",
            "#BtnGuardarCambioPeriodoPerfil"
        ]
    }
];

test.describe('Prueba Cambio Periodo Admin - Test Hgi360 Standard', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testAdmin8901Config.pagina);
    });

    test('Prueba Cambio Periodo Admin - Test Hgi360 Standard', async ({ page }) => {
        await ingresarAplicacion(page, testAdmin8901Config);
        for (const pantalla of PANTALLAS) {
            await validarPantallaNomina360(page, pantalla);
        }
        await cerrarSesion360(page);
    });
});
