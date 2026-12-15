import { test } from '@playwright/test';
import { conParametros360 as conParametrosBase360, antesDeCadaParametros } from '../../../../../../../Funciones/FlujoParametros360PW.js';
import { testContable8901Config } from '../../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// HGI360 Standard: mismas pruebas de Parámetros con la empresa 8901 (testContable8901Config)
const conParametros360 = (page, cuerpo) => conParametrosBase360(page, cuerpo, testContable8901Config);
import { validarPestanaParametros360 } from '../../../../../../../Funciones/HelpersParametros360PW.js';

// Herramientas > Parámetros > Móvil / Servicios (prueba nueva, 29-oct-2026). test.hgi360.com, AutContable, 8901 (Standard Contable).
// Valida los 8 parámetros (Campos Visibles Producto, Tiempo Sincronización GPS, saldos cero, estado del pedido y
// Tiempo de Servicios Web): nombres, solo lectura sin Editar y clic en modo edición sin dejar cambios.

test.describe('Parámetros - Móvil y Servicios - Test Hgi360 Standard', () => {
    test.beforeEach(async ({ page }) => {
        await antesDeCadaParametros(page);
    });

    test('Parámetros Móvil / Servicios - nombres y parámetros clickeables - Test Hgi360 Standard', async ({ page }) => {
        await conParametros360(page, async () => {
            await validarPestanaParametros360(page, 'Movil');
        });
    });
});
