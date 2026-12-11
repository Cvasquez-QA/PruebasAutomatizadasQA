import { test } from '@playwright/test';
import {
    CONFIG_PARAMETROS,
    conParametros360,
    antesDeCadaParametros,
    despuesDeCadaParametros
} from '../../../../../../../Funciones/FlujoParametrosPos360PW.js';
import { validarPestanaParametros360 } from '../../../../../../../Funciones/HelpersParametros360PW.js';

// Herramientas > Parámetros > PH (Propiedad Horizontal; prueba nueva, 29-oct-2026). test.hgi360.com, AutPos, 8902.
// Valida los 16 parámetros (Ph, Documentos, Incentivos y Decimales): nombres, solo lectura sin Editar y clic en
// modo edición sin dejar cambios.

test.describe('Parámetros - PH - Pos Web - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await antesDeCadaParametros(page);
    });

    test.afterEach(async ({ page }) => {
        await despuesDeCadaParametros(page);
    });

    test('Parámetros PH - nombres y parámetros clickeables - Pos Web - Test Hgi360', async ({ page }) => {
        await conParametros360(page, async () => {
            await validarPestanaParametros360(page, 'PH');
        });
    });
});
