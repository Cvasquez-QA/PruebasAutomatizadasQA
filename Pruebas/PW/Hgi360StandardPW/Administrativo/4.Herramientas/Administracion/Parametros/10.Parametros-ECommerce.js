import { test } from '@playwright/test';
import { conParametros360 as conParametrosBase360, antesDeCadaParametros } from '../../../../../../../Funciones/FlujoParametros360PW.js';
import { testAdmin8901Config } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// HGI360 Standard: mismas pruebas de Parámetros con la empresa 8901 (testAdmin8901Config)
const conParametros360 = (page, cuerpo) => conParametrosBase360(page, cuerpo, testAdmin8901Config);
import { validarPestanaParametros360 } from '../../../../../../../Funciones/HelpersParametros360PW.js';

// Herramientas > Parámetros > E-Commerce (prueba nueva, 14-dic-2026). test.hgi360.com, AutAdmin, 8901 Standard.
// Valida los 9 parámetros (Datos Documentos, Tienda y Sincronizar Imágenes): nombres, solo lectura sin Editar y clic
// en modo edición sin dejar cambios. No pulsa Sincronizar.

test.describe('Parámetros - E-Commerce - Test Hgi360 Standard', () => {
    test.beforeEach(async ({ page }) => {
        await antesDeCadaParametros(page);
    });

    test('Parámetros E-Commerce - nombres y parámetros clickeables - Test Hgi360 Standard', async ({ page }) => {
        await conParametros360(page, async () => {
            await validarPestanaParametros360(page, 'Ecommerce');
        });
    });
});
