import { test } from '@playwright/test';
import { probarDuplicadoMaestro360 } from '../../../../../../../../Funciones/HelpersMaestros360PW.js';
import { ingresarAplicacion, cerrarSesion360 } from '../../../../../../../../Funciones/HelpersHgi360PW.js';
import { testContable8901Config } from '../../../../../../../../ParametrosPruebas/ParametrosPruebas.js';

// Inserción de duplicados - IMPUESTOS Y UNIDADES (test.hgi360.com, AutContable).
// Crea el registro de prueba, intenta crearlo de nuevo con el mismo código, valida el rechazo
// ("Ya existe un registro...") y borra el registro. Ids tomados en el navegador el 03-nov-2026.
// Solo Bancos: Conceptos Pago, Entidades Financieras, Formas de Pago, Monedas, Retención, Tarifas y Unidades
// no están en el menú Maestros del módulo Contable.

const BANCOS = {
    maestro: 'Bancos',
    grid: 'gridBancos',
    guardar: 'BtnActualizarBanco_btn',
    campoCodigo: 'txtBancos_Codigo',
    codigo: 'QADUPBAN',
    crear: [
        { id: 'txtBancos_Descripcion', valor: 'midescripcionbanco' }
    ]
};

const MAESTROS = [BANCOS];

test.describe('Prueba Duplicados Contable - Test Hgi360 Standard', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testContable8901Config.pagina);
    });

    test('Prueba Inserción Duplicados - IMPUESTOS Y UNIDADES - Test Hgi360 Standard', async ({ page }) => {
        await ingresarAplicacion(page, testContable8901Config);
        for (const maestro of MAESTROS) {
            await probarDuplicadoMaestro360(page, maestro, testContable8901Config);
        }
        await cerrarSesion360(page);
    });
});
