import { test } from '@playwright/test';
import {
    CONFIG_PARAMETROS,
    conParametros360,
    antesDeCadaParametros,
    despuesDeCadaParametros
} from '../../../../../../../Funciones/FlujoParametrosPos360PW.js';
import { validarPestanaParametros360 } from '../../../../../../../Funciones/HelpersParametros360PW.js';

// Herramientas > Parámetros > E-Commerce (prueba nueva, 14-dic-2026). test.hgi360.com, AutPos, 8902.
// Valida los 9 parámetros (Datos Documentos, Tienda y Sincronizar Imágenes): nombres, solo lectura sin Editar y clic
// en modo edición sin dejar cambios. No pulsa Sincronizar. Inventario: Funciones/InventarioParametros360(PW).js (clave Ecommerce).

test.describe('Parámetros - E-Commerce - Pos Web - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await antesDeCadaParametros(page);
    });

    test.afterEach(async ({ page }) => {
        await despuesDeCadaParametros(page);
    });

    test('Parámetros E-Commerce - nombres y parámetros clickeables - Pos Web - Test Hgi360', async ({ page }) => {
        await conParametros360(page, async () => {
            await validarPestanaParametros360(page, 'Ecommerce');
        });
    });
});
