import { test, expect } from '@playwright/test';
import { testPosWebConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';
import {
    accionFilaGrid360,
    buscarEnGrid360,
    cerrarPestana360,
    cerrarSesion360,
    elegirEnLookup360,
    ingresarAplicacion
} from '../../Funciones/HelpersHgi360PW.js';
import { guardarYConfirmar } from '../../Funciones/HelpersMaestros360PW.js';
import { abrirMaestroConfig360 } from '../../Funciones/MenuMaestros360PW.js';

/**
 * INC06 - Banco de la forma de pago (test.hgi360.com, POS > Maestros > Formas de Pago).
 * Cambia el banco de la forma de pago 1 Efectivo, valida que quedó guardado y deja el banco que tenía.
 */

const GRID = 'gridFormasPago';
const FORMA_PAGO = '1';
const BANCO_PRUEBA = '11 - BANCO CAJA SOCIAL';

async function editarFormaPago(page) {
    await abrirMaestroConfig360(page, testPosWebConfig, 'Formas de Pago', 'impuestos');
    await buscarEnGrid360(page, GRID, 'Efectivo');
    await accionFilaGrid360(page, GRID, FORMA_PAGO, 'Editar');
    await expect(page.locator('#FormasPago_Banco .dx-lookup-field'),
        'No se abrió el formulario de la forma de pago').toBeAttached({ timeout: 15000 });
}

async function cambiarBanco(page, banco) {
    await elegirEnLookup360(page, '#FormasPago_Banco', banco, banco.split(' - ')[0]);
    await guardarYConfirmar(page, 'BtnGuardarFormaPago_btn', /actualizad/i, `Cambiar el banco de la forma de pago a ${banco}`);
}

test.describe('Inconsistencias Erp Web', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPosWebConfig.pagina);
    });

    test('INC06 - BancoFPago', async ({ page }) => {
        const campoBanco = page.locator('#FormasPago_Banco .dx-lookup-field');

        await ingresarAplicacion(page, testPosWebConfig);
        await editarFormaPago(page);
        const bancoOriginal = (await campoBanco.innerText()).trim();

        try {
            await cambiarBanco(page, BANCO_PRUEBA);
            await cerrarPestana360(page);
            await editarFormaPago(page);
            await expect(campoBanco, 'No se almacenó el cambio de banco de la forma de pago').toContainText(BANCO_PRUEBA);
        } finally {
            if (bancoOriginal && bancoOriginal !== BANCO_PRUEBA) {
                await cambiarBanco(page, bancoOriginal);
            }
        }

        await cerrarPestana360(page);
        await cerrarSesion360(page);
    });
});