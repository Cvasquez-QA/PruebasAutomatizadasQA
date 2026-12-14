import { test } from '@playwright/test';
import { conParametros360, antesDeCadaParametros } from '../../../../../../../Funciones/FlujoParametros360PW.js';
import { validarPestanaParametros360 } from '../../../../../../../Funciones/HelpersParametros360PW.js';

// Herramientas > Parámetros > PH (Propiedad Horizontal; prueba nueva, 29-oct-2026). test.hgi360.com, AutAdmin, 8902.
// Valida los 16 parámetros (Ph, Documentos, Incentivos y Decimales): nombres, solo lectura sin Editar y clic en
// modo edición sin dejar cambios.
// 14-dic-2026: portada desde la versión TestCafe (antes no existía en Playwright).

test.describe('Parámetros - PH - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await antesDeCadaParametros(page);
    });

    test('Parámetros PH - nombres y parámetros clickeables - Test Hgi360', async ({ page }) => {
        await conParametros360(page, async () => {
            await validarPestanaParametros360(page, 'PH');
        });
    });
});
