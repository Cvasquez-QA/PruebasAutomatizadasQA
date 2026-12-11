import { test, expect } from '@playwright/test';
import { testPosWebConfig } from '../../ParametrosPruebas/ParametrosPruebas.js';
import {
    buscarEnGrid360,
    cerrarPestana360,
    cerrarSesion360,
    existe,
    filaGrid360,
    ingresarAplicacion,
    nuevoRegistroGrid360
} from '../../Funciones/HelpersHgi360PW.js';
import { llenarCampos } from '../../Funciones/HelpersMaestros360PW.js';
import { abrirMaestroConfig360 } from '../../Funciones/MenuMaestros360PW.js';

/**
 * INC07 - Transacción duplicada (test.hgi360.com, POS > Maestros > Transacciones).
 * Intenta crear la transacción 01, que ya existe, y valida que el ERP la rechace.
 */

const GRID = 'gridTransacciones';
const CODIGO_EXISTENTE = '01';

test.describe('Inconsistencias Erp Web', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(testPosWebConfig.pagina);
    });

    test('INC07-TxDuplicada', async ({ page }) => {
        const toastCreado = page.locator('.erp-toast[data-type="success"]').filter({ visible: true })
            .filter({ hasText: /almacenad|guardad|cread/i });
        const rechazo = page.locator('.erp-form-error__text, .erp-toast[data-type="error"], .erp-toast[data-type="warning"], .swal2-popup')
            .filter({ visible: true })
            .filter({ hasText: 'Ya existe un registro con el código ingresado' });

        await ingresarAplicacion(page, testPosWebConfig);
        await abrirMaestroConfig360(page, testPosWebConfig, 'Transacciones', 'configuracion');

        await buscarEnGrid360(page, GRID, CODIGO_EXISTENTE);
        await expect(filaGrid360(page, GRID, CODIGO_EXISTENTE),
            `No existe la transacción ${CODIGO_EXISTENTE}: la prueba necesita un código existente`).toBeAttached({ timeout: 15000 });

        await nuevoRegistroGrid360(page, GRID);
        await llenarCampos(page, [
            { id: 'TxtTransaccion_Codigo', valor: CODIGO_EXISTENTE },
            { id: 'TxtTransaccion_Descripcion', valor: 'pruebatxduplicada' }
        ]);
        await page.locator('#BtnGuardarTransaccion').filter({ visible: true }).click();

        expect(await existe(toastCreado, 3000), 'El ERP dejó guardar la transacción 01 duplicada').toBeFalsy();
        await expect(rechazo, 'No salió el mensaje emergente diciendo que ya existe esa transacción').toBeAttached({ timeout: 15000 });

        const confirmar = page.locator('button.swal2-confirm').filter({ visible: true });
        if (await existe(confirmar, 1000)) {
            await confirmar.click();
        }

        await cerrarPestana360(page);
        await cerrarSesion360(page);
    });
});