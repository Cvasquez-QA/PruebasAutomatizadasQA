import { test } from '@playwright/test';
import {
    CONFIG_PARAMETROS,
    conParametros360,
    antesDeCadaParametros,
    despuesDeCadaParametros
} from '../../../../../../../Funciones/FlujoParametrosPos360PW.js';
import { validarPestanaParametros360 } from '../../../../../../../Funciones/HelpersParametros360PW.js';

// Herramientas > Parámetros > Móvil / Servicios (prueba nueva, 29-oct-2026). test.hgi360.com, AutPos, 8902.
// Valida los 8 parámetros (Campos Visibles Producto, Tiempo Sincronización GPS, saldos cero, estado del pedido y
// Tiempo de Servicios Web): nombres, solo lectura sin Editar y clic en modo edición sin dejar cambios.

test.describe('Parámetros - Móvil y Servicios - Pos Web - Test Hgi360', () => {
    test.beforeEach(async ({ page }) => {
        await antesDeCadaParametros(page);
    });

    test.afterEach(async ({ page }) => {
        await despuesDeCadaParametros(page);
    });

    test('Parámetros Móvil / Servicios - nombres y parámetros clickeables - Pos Web - Test Hgi360', async ({ page }) => {
        await conParametros360(page, async () => {
            await validarPestanaParametros360(page, 'Movil');
        });
    });
});
