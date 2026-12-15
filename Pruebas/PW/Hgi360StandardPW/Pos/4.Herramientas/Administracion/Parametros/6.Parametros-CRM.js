import { test } from '@playwright/test';
import {
    CONFIG_PARAMETROS,
    conParametros360 as conParametrosBase360,
    antesDeCadaParametros,
    despuesDeCadaParametros
} from '../../../../../../../Funciones/FlujoParametros360PW.js';
import { testPosWeb8901Config } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// HGI360 Standard: mismas pruebas de Parámetros con la empresa 8901 (testPosWeb8901Config)
const conParametros360 = (page, cuerpo) => conParametrosBase360(page, cuerpo, testPosWeb8901Config);
import { validarPestanaParametros360 } from '../../../../../../../Funciones/HelpersParametros360PW.js';

// Herramientas > Parámetros > CRM (prueba nueva, 29-oct-2026). test.hgi360.com, AutPos, 8902.
// Valida los 24 parámetros (Oportunidades, Agenda, Casos y Parámetros por defecto): que existan con su nombre,
// que sin Editar estén en solo lectura y que en modo edición respondan al clic sin dejar cambios.
// Las descripciones de Fecha 1..4 no tienen etiqueta propia (van al lado de cada casilla Fecha N).

test.describe('Parámetros - CRM - Pos Web - Test Hgi360 Standard', () => {
    test.beforeEach(async ({ page }) => {
        await antesDeCadaParametros(page);
    });

    test.afterEach(async ({ page }) => {
        await despuesDeCadaParametros(page);
    });

    test('Parámetros CRM - nombres y parámetros clickeables - Pos Web - Test Hgi360 Standard', async ({ page }) => {
        await conParametros360(page, async () => {
            await validarPestanaParametros360(page, 'CRM');
        });
    });
});
